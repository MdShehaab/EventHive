@echo off
REM EventHive Deployment Script for Windows
REM This script deploys the EventHive application using Docker Compose

echo 🚀 Starting EventHive deployment...

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.example .env
    echo ⚠️  Please edit .env file with your production settings before continuing.
    echo    Important: Change SECRET_KEY and other sensitive values!
    pause
)

REM Create necessary directories
echo 📁 Creating necessary directories...
if not exist instance mkdir instance
if not exist ssl mkdir ssl
if not exist logs mkdir logs

REM Build and start services
echo 🔨 Building and starting services...
docker-compose down --remove-orphans
docker-compose build --no-cache
docker-compose up -d

REM Wait for services to be ready
echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...
docker-compose ps | findstr "Up" >nul
if %errorlevel% equ 0 (
    echo ✅ Services are running successfully!
    echo.
    echo 🌐 Application is available at:
    echo    - HTTP: http://localhost
    echo    - Direct Flask: http://localhost:5000
    echo.
    echo 📊 To view logs:
    echo    docker-compose logs -f
    echo.
    echo 🛑 To stop services:
    echo    docker-compose down
    echo.
    echo 🔄 To restart services:
    echo    docker-compose restart
) else (
    echo ❌ Services failed to start. Check logs with: docker-compose logs
    pause
    exit /b 1
)

echo 🎉 Deployment completed successfully!
pause
