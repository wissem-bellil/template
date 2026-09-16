@echo off
cd /d "%~dp0"
start "GymRat server" cmd /k "node server.js"
timeout /t 1 /nobreak >nul
start "" "http://localhost:5500"
