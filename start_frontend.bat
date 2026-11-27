@echo off
echo ============================================
echo   VeritasAI Frontend Dev Server
echo ============================================
cd /d "%~dp0frontend"
echo Starting Vite dev server on http://localhost:5173 ...
echo Press Ctrl+C to stop.
echo.
npm run dev
pause
