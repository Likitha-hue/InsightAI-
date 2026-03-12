@echo off
REM InsightAI Dashboard Setup Script for Windows

setlocal enabledelayedexpansion

echo ================================
echo InsightAI Dashboard Setup
echo ================================
echo.

REM Install backend dependencies
echo Setting up Backend...
cd backend
echo Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies!
    pause
    exit /b 1
)
echo [OK] Backend dependencies installed
echo.

REM Go back to root
cd ..

REM Install frontend dependencies
echo Setting up Frontend...
cd frontend
echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies!
    pause
    exit /b 1
)
echo [OK] Frontend dependencies installed
echo.

REM Go back to root
cd ..

echo ================================
echo Setup Complete!
echo ================================
echo.
echo To start the application:
echo.
echo Terminal 1 - Start Backend:
echo   cd backend
echo   npm start
echo.
echo Terminal 2 - Start Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo.
pause
