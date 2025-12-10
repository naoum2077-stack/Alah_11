@echo off
REM Antigravity AI Forex Trading Desktop Application Launcher
REM This script launches the application in your default web browser

echo ========================================
echo  Antigravity AI Forex Trading
echo  Professional Trading Analysis
echo ========================================
echo.
echo Starting application...
echo.

REM Get the directory where this batch file is located
set "APP_DIR=%~dp0"

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python not found! Trying alternative method...
    start "" "index.html"
    exit /b
)

REM Start Python HTTP server
echo Starting local server...
echo.
echo Application will open in your browser automatically.
echo Press Ctrl+C to stop the server when done.
echo.
echo ========================================

REM Open browser after a short delay
timeout /t 2 /nobreak >nul
start http://localhost:9000

REM Start server in current directory
cd /d "%APP_DIR%"
python -m http.server 9000

pause
