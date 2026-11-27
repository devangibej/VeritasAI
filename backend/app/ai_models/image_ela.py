import os
import io
import uuid
import numpy as np
from PIL import Image, ImageChops, ImageEnhance, ExifTags
import cv2
from app.config import FORENSICS_DIR

class ImageForensicsAnalyzer:
    def __init__(self):
        pass

    def perform_ela(self, image_path: str, quality: int = 90) -> dict:
        """
        Executes Error Level Analysis (ELA) by re-compressing the image at a known quality
        and calculating pixel-level compression artifact deltas.
        """
        try:
            original = Image.open(image_path).convert('RGB')
            filename = f"ela_{uuid.uuid4().hex[:8]}.jpg"
            ela_output_path = FORENSICS_DIR / filename

            # Resave to memory buffer at target quality
            buffer = io.BytesIO()
            original.save(buffer, 'JPEG', quality=quality)
            buffer.seek(0)
            resaved = Image.open(buffer)

            # Calculate difference
            ela_diff = ImageChops.difference(original, resaved)

            # Determine scale factor based on max difference
            extrema = ela_diff.getextrema()
            max_diff = max([ex[1] for ex in extrema]) if extrema else 1
            if max_diff == 0:
                max_diff = 1
            scale = 255.0 / max_diff

            # Enhance difference
            ela_enhanced = ImageEnhance.Brightness(ela_diff).enhance(scale * 1.5)
            ela_enhanced.save(str(ela_output_path), 'JPEG')

            # Calculate mean difference intensity
            diff_array = np.array(ela_diff)
            mean_error = float(np.mean(diff_array))
            max_error = float(np.max(diff_array))
            std_error = float(np.std(diff_array))

            # Interpretation
            anomaly_detected = False
            suspicion_level = "Low"
            notes = "Compression error distribution is relatively uniform across the frame."

            if std_error > 12.0 or max_error > 80:
                anomaly_detected = True
                suspicion_level = "High" if std_error > 20.0 else "Moderate"
                notes = "Pronounced variations in error level detected. Discrepancies may indicate localized editing, splicing, or varied compression histories."

            return {
                "ela_image_url": f"/uploads/forensics/{filename}",
                "mean_error": round(mean_error, 2),
                "max_error": round(max_error, 2),
                "std_deviation": round(std_error, 2),
                "anomaly_detected": anomaly_detected,
                "suspicion_level": suspicion_level,
                "interpretation": notes
            }
        except Exception as e:
            return {
                "ela_image_url": None,
                "error": str(e),
                "suspicion_level": "Undetermined",
                "interpretation": "Unable to compute ELA due to file format incompatibility."
            }

    def inspect_exif(self, image_path: str) -> dict:
        """
        Extracts and analyzes EXIF metadata, camera tags, software signatures, and GPS.
        """
        metadata = {}
        flags = []
        is_edited = False
        software_detected = None

        try:
            image = Image.open(image_path)
            exif_data = image.getexif()

            if exif_data:
                for tag_id, value in exif_data.items():
                    tag_name = ExifTags.TAGS.get(tag_id, str(tag_id))
                    # Sanitize value string
                    if isinstance(value, bytes):
                        try:
                            value = value.decode(errors='ignore')
                        except Exception:
                            value = str(value)
                    metadata[tag_name] = str(value)[:120]

            # Check for editing software tags
            software_keys = ["Software", "ProcessingSoftware", "ImageDescription"]
            for k in software_keys:
                if k in metadata:
                    val = metadata[k].lower()
                    if any(sw in val for sw in ["photoshop", "gimp", "lightroom", "canva", "snapseed", "picsart"]):
                        is_edited = True
                        software_detected = metadata[k]
                        flags.append(f"Image edited using software: {metadata[k]}")
                    elif any(ai in val for ai in ["midjourney", "stable diffusion", "dall-e", "comfyui", "flux"]):
                        is_edited = True
                        software_detected = metadata[k]
                        flags.append(f"AI generation metadata detected: {metadata[k]}")

            # Check for stripped EXIF
            if not metadata:
                flags.append("Metadata is completely stripped (common in social media uploads and generated content).")

            return {
                "has_exif": bool(metadata),
                "software_signature": software_detected,
                "is_software_edited": is_edited,
                "camera_make": metadata.get("Make", "Unknown / Not recorded"),
                "camera_model": metadata.get("Model", "Unknown / Not recorded"),
                "date_time_original": metadata.get("DateTimeOriginal", metadata.get("DateTime", "Not recorded")),
                "flags": flags,
                "raw_tags": {k: v for k, v in list(metadata.items())[:12]}
            }
        except Exception as e:
            return {
                "has_exif": False,
                "error": str(e),
                "flags": ["Could not parse EXIF metadata."]
            }

    def analyze_noise_and_edges(self, image_path: str) -> dict:
        """
        Uses OpenCV to calculate Laplacian variance (blur consistency) and local noise distribution.
        """
        try:
            img = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
            if img is None:
                return {"status": "error", "message": "Failed to read image with OpenCV"}

            # Overall sharpness / blur metric via Laplacian
            laplacian_var = float(cv2.Laplacian(img, cv2.CV_64F).var())
            
            # Divide into 4 quadrants to check noise / sharpness variance consistency
            h, w = img.shape
            quadrants = [
                img[0:h//2, 0:w//2],
                img[0:h//2, w//2:w],
                img[h//2:h, 0:w//2],
                img[h//2:h, w//2:w]
            ]
            quadrant_vars = [float(cv2.Laplacian(q, cv2.CV_64F).var()) for q in quadrants]
            max_quad = max(quadrant_vars)
            min_quad = min(quadrant_vars)
            quad_ratio = (max_quad / (min_quad + 1e-5))

            inconsistent_sharpness = quad_ratio > 4.5

            # FFT Frequency domain analysis for synthetic pattern detection
            f = np.fft.fft2(img)
            fshift = np.fft.fftshift(f)
            magnitude_spectrum = 20 * np.log(np.abs(fshift) + 1)
            high_freq_ratio = float(np.mean(magnitude_spectrum > 120))

            ai_artifact_likelihood = "Low"
            if high_freq_ratio < 0.08 and laplacian_var < 80:
                ai_artifact_likelihood = "Moderate (High surface smoothing typical of synthetic generators)"
            elif high_freq_ratio > 0.45 and quad_ratio < 1.4:
                ai_artifact_likelihood = "Moderate (Periodic frequency peaks detected)"

            return {
                "laplacian_variance": round(laplacian_var, 2),
                "quadrant_variance_ratio": round(quad_ratio, 2),
                "inconsistent_regions_detected": inconsistent_sharpness,
                "high_frequency_density": round(high_freq_ratio, 3),
                "synthetic_texture_indicators": ai_artifact_likelihood
            }
        except Exception as e:
            return {"error": str(e)}

    def extract_ocr_text(self, image_path: str) -> dict:
        """
        Extracts textual content from images (memes, infographics, screenshots)
        using OCR / pattern heuristics.
        """
        try:
            # Check if pytesseract is available
            import pytesseract
            img = Image.open(image_path)
            text = pytesseract.image_to_string(img)
            clean_text = text.strip()
            return {
                "ocr_available": True,
                "extracted_text": clean_text,
                "has_text": len(clean_text) > 5
            }
        except Exception:
            # Fallback when tesseract binary isn't in system path
            return {
                "ocr_available": False,
                "extracted_text": "",
                "has_text": False,
                "note": "OCR engine running in demonstration/fallback mode (install Tesseract-OCR for full OCR text recognition)."
            }

image_forensics = ImageForensicsAnalyzer()
