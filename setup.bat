@echo off
REM College Login System - Setup Script for Windows
REM This script helps you set up the project quickly

echo.
echo College Login System - Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo [OK] Node.js is installed
node --version

echo.
echo Installing backend dependencies...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install backend dependencies
    exit /b 1
)
echo [OK] Backend dependencies installed
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install frontend dependencies
    exit /b 1
)
echo [OK] Frontend dependencies installed
cd ..

echo.
echo Setting up database...
echo Please run these commands manually in PostgreSQL:
echo   createdb college_login
echo   psql college_login ^< backend/database/schema.sql
echo.

REM Create backend .env if it doesn't exist
if not exist backend\.env (
    echo Creating backend .env file...
    copy backend\.env.example backend\.env
    echo [OK] Backend .env created
) else (
    echo [WARNING] Backend .env already exists
)

REM Create frontend .env if it doesn't exist
if not exist frontend\.env (
    echo Creating frontend .env file...
    copy frontend\.env.example frontend\.env
    echo [OK] Frontend .env created
) else (
    echo [WARNING] Frontend .env already exists
)

echo.
echo Setup complete!
echo.
echo Next steps:
echo 1. Create database: createdb college_login
echo 2. Run schema: psql college_login ^< backend/database/schema.sql
echo 3. Update backend/.env with your database credentials if needed
echo 4. Start backend:  cd backend ^&^& npm run dev
echo 5. Start frontend: cd frontend ^&^& npm run dev
echo 6. Open http://localhost:5173 in your browser
echo.
echo For more information, see QUICKSTART.md
echo.
pause
