@echo off
echo ============================================
echo   VeritasAI Backend Server
echo ============================================
cd /d "%~dp0backend"
echo Starting FastAPI server on http://127.0.0.1:8000 ...
echo Press Ctrl+C to stop.
echo.
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
pause
