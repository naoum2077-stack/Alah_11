# Antigravity AI Forex Trading Desktop Application Launcher
# PowerShell Script for launching the application

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Antigravity AI Forex Trading" -ForegroundColor Magenta
Write-Host " Professional Trading Analysis" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $appDir

Write-Host "Starting application..." -ForegroundColor Green
Write-Host ""

# Check if Python is available
$pythonAvailable = $false
try {
    $pythonVersion = python --version 2>&1
    if ($pythonVersion -match "Python") {
        $pythonAvailable = $true
        Write-Host "Python detected: $pythonVersion" -ForegroundColor Green
    }
}
catch {
    Write-Host "Python not found, using alternative method..." -ForegroundColor Yellow
}

if ($pythonAvailable) {
    Write-Host ""
    Write-Host "Starting local server on http://localhost:9000" -ForegroundColor Cyan
    Write-Host "Opening browser..." -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Press Ctrl+C to stop the server when done." -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    
    # Open browser after delay
    Start-Sleep -Seconds 2
    Start-Process "http://localhost:9000"
    
    # Start HTTP server
    python -m http.server 9000
}
else {
    # Fallback: open HTML file directly
    Write-Host "Opening application directly..." -ForegroundColor Yellow
    $indexPath = Join-Path $appDir "index.html"
    Start-Process $indexPath
}

Write-Host ""
Write-Host "Application closed." -ForegroundColor Green
pause
