@echo off
setlocal
cd /d "%~dp0"
title AMS - Start application
 echo ==========================================
 echo Attendance Management System - Local demo
 echo ==========================================
where node >nul 2>&1
if errorlevel 1 goto no_node
where npm >nul 2>&1
if errorlevel 1 goto no_node
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22 || (a===22 && b>=12)?0:1)"
if errorlevel 1 goto no_node
if not exist .env copy .env.example .env >nul
if errorlevel 1 goto failed
 echo Checking local MongoDB...
powershell -NoProfile -Command "$c = New-Object Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1',27017); exit 0 } catch { exit 1 } finally { $c.Dispose() }" >nul 2>&1
if errorlevel 1 goto no_mongo
if exist node_modules\.bin\vite.cmd if exist node_modules\.bin\concurrently.cmd goto seed
 echo Installing project dependencies. Internet access is required the first time.
call npm install
if errorlevel 1 goto failed
:seed
 echo Preparing demo accounts and sample records...
call npm run seed
if errorlevel 1 goto failed
 echo.
 echo Open http://localhost:5173 in your browser after Vite starts.
 echo Keep this window open. Press Ctrl+C to stop the application.
call npm run dev
if errorlevel 1 goto failed
exit /b 0
:no_node
 echo Install a supported Node.js LTS version (22.12 or newer), then reopen this file.
 echo https://nodejs.org/en/download
pause
exit /b 1
:no_mongo
 echo Cannot connect to local MongoDB on port 27017.
 echo Install MongoDB Community Server if missing. Open Windows Services
 echo (services.msc) and start MongoDB Server, then run this file again.
 echo https://www.mongodb.com/try/download/community
pause
exit /b 1
:failed
 echo Setup or startup failed. Read the error above before retrying.
pause
exit /b 1
