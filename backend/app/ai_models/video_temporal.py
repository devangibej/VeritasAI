import os
import uuid
from pathlib import Path
from typing import Dict, List, Any
import numpy as np
import cv2
from app.config import FRAMES_DIR

class VideoTemporalAnalyzer:
    def __init__(self):
        # Load OpenCV default Haar cascade for face detection
        cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
        if os.path.exists(cascade_path):
            self.face_cascade = cv2.CascadeClassifier(cascade_path)
        else:
            self.face_cascade = None

    def analyze_video(self, video_path: str, max_keyframes: int = 8) -> Dict[str, Any]:
        """
        Extracts keyframes, checks temporal continuity between consecutive frames,
        and analyzes facial regions for deepfake indicators.
        """
        cap = cv2.VideoCapture(video_path)
        if not cap.isOpened():
            return {
                "success": False,
                "error": "Failed to open video file. Unsupported format or corrupt video stream."
            }

        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        duration = total_frames / fps if fps > 0 else 0.0

        if total_frames <= 0:
            cap.release()
            return {"success": False, "error": "Video contains 0 frames."}

        # Select frame indices to sample evenly
        sample_indices = np.linspace(0, total_frames - 1, min(max_keyframes, max(1, total_frames)), dtype=int)
        
        extracted_keyframes: List[Dict[str, Any]] = []
        timeline: List[Dict[str, Any]] = []
        suspicious_frames_count = 0
        faces_detected_count = 0
        temporal_diffs = []

        prev_gray_frame = None

        current_frame_idx = 0
        sample_set = set(sample_indices)

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            timestamp = round(current_frame_idx / fps, 2)
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

            # Calculate frame difference with previous frame for motion/flicker
            if prev_gray_frame is not None:
                # Resize for quick diff
                small_curr = cv2.resize(gray, (160, 90))
                small_prev = cv2.resize(prev_gray_frame, (160, 90))
                diff = float(np.mean(cv2.absdiff(small_curr, small_prev)))
                temporal_diffs.append(diff)
            else:
                diff = 0.0
            
            prev_gray_frame = cv2.resize(gray, (160, 90))

            if current_frame_idx in sample_set:
                frame_filename = f"frame_{uuid.uuid4().hex[:8]}_{current_frame_idx}.jpg"
                frame_out_path = FRAMES_DIR / frame_filename

                # Detect faces
                faces = []
                face_manipulation_score = 0.0
                if self.face_cascade is not None:
                    detected_faces = self.face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30))
                    for (x, y, w, h) in detected_faces:
                        faces_detected_count += 1
                        # Analyze face ROI for blending blur & boundary variance
                        face_roi = gray[y:y+h, x:x+w]
                        laplacian_var = float(cv2.Laplacian(face_roi, cv2.CV_64F).var())
                        
                        # Boundary edge artifact heuristic
                        boundary_strip = gray[max(0, y-5):min(gray.shape[0], y+h+5), max(0, x-5):min(gray.shape[1], x+w+5)]
                        boundary_lap = float(cv2.Laplacian(boundary_strip, cv2.CV_64F).var())
                        ratio = laplacian_var / (boundary_lap + 1e-5)
                        
                        # If face is substantially blurrier or sharper than boundary, bump risk
                        anomaly = abs(1.0 - ratio) > 0.45 or laplacian_var < 50
                        risk = 68.0 if anomaly else 18.0
                        face_manipulation_score = max(face_manipulation_score, risk)

                        faces.append({
                            "bbox": [int(x), int(y), int(w), int(h)],
                            "laplacian_sharpness": round(laplacian_var, 1),
                            "boundary_ratio": round(ratio, 2),
                            "anomaly_flag": anomaly
                        })

                # Determine per-frame risk
                is_suspicious = face_manipulation_score > 50 or (diff > 45.0)
                if is_suspicious:
                    suspicious_frames_count += 1

                # Save annotated/original keyframe image
                cv2.imwrite(str(frame_out_path), frame)

                keyframe_info = {
                    "frame_index": current_frame_idx,
                    "timestamp_sec": timestamp,
                    "image_url": f"/uploads/frames/{frame_filename}",
                    "faces_count": len(faces),
                    "faces_data": faces,
                    "manipulation_risk": round(face_manipulation_score, 1),
                    "is_suspicious": is_suspicious,
                    "temporal_delta": round(diff, 2)
                }
                extracted_keyframes.append(keyframe_info)

                timeline.append({
                    "timestamp": f"{timestamp}s",
                    "time_sec": timestamp,
                    "risk_score": round(max(face_manipulation_score, min(100.0, diff * 1.5)), 1),
                    "status": "High Risk" if is_suspicious else "Normal"
                })

            current_frame_idx += 1

        cap.release()

        # Overall synthesis
        avg_temporal_jitter = float(np.mean(temporal_diffs)) if temporal_diffs else 0.0
        suspicion_ratio = suspicious_frames_count / max(1, len(extracted_keyframes))

        overall_deepfake_probability = round(
            min(96.0, (suspicion_ratio * 65.0) + (min(30.0, avg_temporal_jitter * 0.8))), 1
        )

        if overall_deepfake_probability > 65:
            assessment = "High Likelihood of Deepfake / Synthetic Face Swap"
        elif overall_deepfake_probability > 35:
            assessment = "Inconclusive / Mixed Temporal Artifacts"
        else:
            assessment = "Consistent Facial & Temporal Dynamics (Low Manipulation Likelihood)"

        return {
            "success": True,
            "video_metadata": {
                "fps": round(fps, 2),
                "total_frames": total_frames,
                "duration_seconds": round(duration, 2),
                "resolution": f"{int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))}x{int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))}"
            },
            "overall_assessment": assessment,
            "deepfake_probability": overall_deepfake_probability,
            "temporal_consistency_score": round(max(0.0, 100.0 - (avg_temporal_jitter * 2.0)), 1),
            "faces_detected": faces_detected_count > 0,
            "keyframes": extracted_keyframes,
            "timeline": timeline,
            "technical_notes": [
                f"Sampled {len(extracted_keyframes)} keyframes across {round(duration, 1)} seconds.",
                f"Facial boundaries analyzed via Haar Cascades and Laplacian edge gradients.",
                f"Temporal inter-frame variance averaged {round(avg_temporal_jitter, 2)} units."
            ]
        }

video_analyzer = VideoTemporalAnalyzer()
