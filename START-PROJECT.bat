@echo off
setlocal
cd /d "%~dp0"
title DADA PERFUME - Local Development Launcher

echo ==================================================
echo   DADA PERFUME (AXTREVA TECHNOLOGIES)
echo   Starting MERN Application in DEMO Mode
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed. Please install Node.js 20+ LTS.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installing dependencies...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

if not exist ".env" (
  copy ".env.example" ".env" >nul
  echo Created .env from .env.example (APP_MODE=demo).
)

echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000/api/health
echo Admin:    http://localhost:5173/admin
echo.
set APP_MODE=demo
node -e "fetch('http://localhost:5173/api/products',{signal:AbortSignal.timeout(2000)}).then(r=>r.json()).then(d=>process.exit(d.mode==='demo'&&d.data.some(p=>p.slug==='ad-special')?0:1)).catch(()=>process.exit(1))"
if not errorlevel 1 (
  start "" http://localhost:5173
  exit /b 0
)
call npm run dev
pause
