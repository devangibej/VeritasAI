import os
import sys
import time
import subprocess
import shutil
from pathlib import Path

BASE_DIR = Path(r"C:\Users\DEVANGI\Desktop\VeritasAI")
FIG_DIR = BASE_DIR / "VeritasAI_Project_Report" / "figures"
FIG_DIR.mkdir(parents=True, exist_ok=True)

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

def take_screenshot(url: str, output_path: Path, wait_sec: float = 3.0, width: int = 1440, height: int = 900):
    print(f"Capturing {url} -> {output_path.name}...")
    cmd = [
        CHROME_PATH,
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        f"--window-size={width},{height}",
        f"--virtual-time-budget=5000",
        f"--screenshot={str(output_path)}",
        url
    ]
    try:
        subprocess.run(cmd, capture_output=True, timeout=20)
        time.sleep(1)
        if output_path.exists():
            print(f"  [OK] Saved {output_path.name} ({output_path.stat().st_size} bytes)")
        else:
            print(f"  [FAIL] Did not generate {output_path.name}")
    except Exception as e:
        print(f"  [ERROR] {e}")

def main():
    # 1. Start Backend
    print("Starting FastAPI Backend...")
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8000"],
        cwd=str(BASE_DIR / "backend"),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )

    # 2. Start Frontend dev server or static server
    # Since dist is already built, let's start a static python server for dist OR npm run dev
    # Using npm run dev will give us the live React app with routing and api proxy
    print("Starting Frontend Server...")
    frontend_proc = subprocess.Popen(
        ["npm.cmd", "run", "dev"],
        cwd=str(BASE_DIR / "frontend"),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE
    )

    time.sleep(6) # Wait for servers to spin up

    try:
        # Take screenshots of all pages
        targets = [
            ("http://localhost:5173/", FIG_DIR / "01_homepage.png"),
            ("http://localhost:5173/dashboard", FIG_DIR / "02_dashboard.png"),
            ("http://localhost:5173/text-verification", FIG_DIR / "03_text_verification.png"),
            ("http://localhost:5173/image-verification", FIG_DIR / "04_image_verification.png"),
            ("http://localhost:5173/video-verification", FIG_DIR / "05_video_verification.png"),
            ("http://localhost:5173/evidence", FIG_DIR / "06_evidence_explorer.png"),
            ("http://localhost:5173/history", FIG_DIR / "07_verification_history.png"),
            ("http://localhost:5173/reports", FIG_DIR / "08_reports_dossier.png"),
            ("http://localhost:5173/settings", FIG_DIR / "09_user_profile_settings.png"),
            ("http://127.0.0.1:8000/docs", FIG_DIR / "10_fastapi_swagger_docs.png"),
            ("http://127.0.0.1:8000/api/health", FIG_DIR / "11_backend_health_api.png"),
        ]

        for url, out_path in targets:
            take_screenshot(url, out_path, wait_sec=3.0)

        # Also copy actual forensic evidence images
        ela_src = BASE_DIR / "uploads" / "forensics" / "ela_bfaa554e.jpg"
        if ela_src.exists():
            shutil.copy(ela_src, FIG_DIR / "12_ela_forensic_heatmap.jpg")
            print("  [OK] Copied ELA forensic heatmap")

        frame_src = BASE_DIR / "uploads" / "frames" / "frame_1aa6a281_601.jpg"
        if frame_src.exists():
            shutil.copy(frame_src, FIG_DIR / "13_video_temporal_keyframe.jpg")
            print("  [OK] Copied video temporal keyframe")

    finally:
        print("Stopping servers...")
        backend_proc.terminate()
        frontend_proc.terminate()
        try:
            backend_proc.kill()
            frontend_proc.kill()
        except Exception:
            pass
        print("Done capturing screenshots.")

if __name__ == "__main__":
    main()
