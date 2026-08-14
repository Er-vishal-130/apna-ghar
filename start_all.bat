@echo off
title SmartStays - B.Tech CSE Project Launcher
echo ======================================================================
echo           SmartStays AI PG Recommendation Engine & Analytics
echo ======================================================================
echo.
echo Starting Python FastAPI AI Microservice (Port 8000)...
start "SmartStays - Python AI Microservice" cmd /k "cd /d %~dp0ai_service && py -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

echo Starting Node.js Express Gateway & Socket.io (Port 5000)...
start "SmartStays - Node Gateway Server" cmd /k "cd /d %~dp0backend && npm.cmd start"

echo Starting React Vite Frontend App (Port 3000)...
start "SmartStays - React Frontend" cmd /k "cd /d %~dp0frontend && npm.cmd run dev"

echo.
echo All microservices launched!
echo - Frontend UI: http://localhost:3000
echo - Node Gateway API: http://localhost:5000
echo - Python AI Docs: http://localhost:8000/docs
echo.
pause
