@echo off
echo ========================================
echo Student Task Manager Setup Script
echo ========================================
echo.

echo Installing backend dependencies...
cd backend
call npm install
echo.

echo Installing frontend dependencies...
cd ..\frontend
call npm install
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Set up MongoDB (see README.md for instructions)
echo 2. Start the backend: cd backend && npm run dev
echo 3. Start the frontend: cd frontend && npm start
echo.
echo The application will be available at http://localhost:3000
echo.
pause
