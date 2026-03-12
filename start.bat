@echo off
REM Quick Start Script - Runs both backend and frontend

echo ================================
echo InsightAI Dashboard - Quick Start
echo ================================
echo.
echo Starting Backend Server...
cd backend
start cmd /k npm start

cd ..

echo.
echo Waiting 3 seconds before starting Frontend...
timeout /t 3

echo Starting Frontend Server...
cd frontend
start cmd /k npm run dev

cd ..

echo.
echo Both servers are starting!
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Close the command windows to stop the servers.
pause
