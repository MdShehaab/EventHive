@echo off
REM EventHive Vercel Deployment Script for Windows
REM This script helps prepare and deploy EventHive to Vercel

echo 🚀 EventHive Vercel Deployment Helper
echo ======================================

REM Check if git is initialized
if not exist ".git" (
    echo 📁 Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit for Vercel deployment"
)

REM Check if files exist
echo 🔍 Checking required files...

if not exist "vercel.json" (
    echo ❌ Missing vercel.json
    goto :error
)
if not exist "api\index.py" (
    echo ❌ Missing api\index.py
    goto :error
)
if not exist "requirements-vercel.txt" (
    echo ❌ Missing requirements-vercel.txt
    goto :error
)
if not exist "templates" (
    echo ❌ Missing templates folder
    goto :error
)
if not exist "static" (
    echo ❌ Missing static folder
    goto :error
)

echo ✅ All required files present

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing Vercel CLI...
    npm install -g vercel
)

echo 🔧 Vercel CLI ready

REM Create .vercelignore if it doesn't exist
if not exist ".vercelignore" (
    echo 📝 Creating .vercelignore...
    (
        echo # Development files
        echo __pycache__/
        echo *.pyc
        echo *.pyo
        echo *.pyd
        echo .Python
        echo env/
        echo venv/
        echo .venv/
        echo ENV/
        echo env.bak/
        echo venv.bak/
        echo.
        echo # IDE
        echo .vscode/
        echo .idea/
        echo *.swp
        echo *.swo
        echo.
        echo # OS
        echo .DS_Store
        echo Thumbs.db
        echo.
        echo # Project specific
        echo instance/
        echo *.db
        echo .env
        echo .env.local
        echo logs/
        echo ssl/
        echo.
        echo # Docker
        echo Dockerfile
        echo docker-compose.yml
        echo nginx.conf
        echo .dockerignore
        echo.
        echo # Deployment scripts
        echo deploy.sh
        echo deploy.bat
        echo deploy-vercel.sh
        echo.
        echo # Documentation
        echo DEPLOYMENT.md
        echo VERCEL_DEPLOYMENT.md
        echo QUICK_DEPLOY.md
        echo DEPLOYMENT_SUMMARY.md
    ) > .vercelignore
)

echo 📋 Deployment checklist:
echo 1. ✅ Code prepared
echo 2. ✅ Vercel CLI installed
echo 3. ✅ .vercelignore created
echo.
echo 🚀 Ready to deploy! Next steps:
echo.
echo 1. Push to GitHub:
echo    git add .
echo    git commit -m "Prepare for Vercel deployment"
echo    git push origin main
echo.
echo 2. Deploy to Vercel:
echo    vercel
echo.
echo 3. Set environment variables in Vercel dashboard:
echo    - SECRET_KEY: your-secret-key
echo    - FLASK_ENV: production
echo    - DATABASE_URL: your-postgresql-connection-string
echo.
echo 4. Configure PostgreSQL database (required for Vercel)
echo    - Use Vercel Postgres, Neon, Supabase, or Railway
echo.
echo 📚 For detailed instructions, see VERCEL_DEPLOYMENT.md
echo.
echo 🎉 Happy deploying!
pause
goto :end

:error
echo.
echo ❌ Please ensure all required files are present before deploying.
echo See VERCEL_DEPLOYMENT.md for detailed instructions.
pause
exit /b 1

:end
