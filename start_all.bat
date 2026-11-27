@echo off
echo ============================================
echo   VeritasAI - Starting All Services
echo ============================================
echo.
echo [1/2] Starting Backend (FastAPI on :8000) in a new window...
start "VeritasAI Backend" cmd /k "cd /d %~dp0backend && python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload"

timeout /t 3 /nobreak >nul

echo [2/2] Starting Frontend (Vite on :5173) in a new window...
start "VeritasAI Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Both servers are starting!
echo   Backend:  http://127.0.0.1:8000
echo   Frontend: http://localhost:5173
echo   API Docs: http://127.0.0.1:8000/docs
echo.
echo Opening the app in your browser in 5 seconds...
timeout /t 5 /nobreak >nul
start http://localhost:5173
