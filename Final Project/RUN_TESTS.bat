@echo off
setlocal
cd /d "%~dp0"
title AMS - Testing
 echo Keep START_AMS.bat running before executing the live tests.
 echo Use the local demonstration database only.
call npm test
if errorlevel 1 goto failed
call npm run test:system
if errorlevel 1 goto failed
 echo Automated test commands completed successfully. Record observed results only.
 echo Manual browser and usability testing are still required.
pause
exit /b 0
:failed
 echo A test or prerequisite failed. Read the output above.
pause
exit /b 1
