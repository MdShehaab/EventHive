#!/bin/bash

# EventHive Vercel Deployment Script
# This script helps prepare and deploy EventHive to Vercel

echo "🚀 EventHive Vercel Deployment Helper"
echo "======================================"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📁 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit for Vercel deployment"
fi

# Check if files exist
echo "🔍 Checking required files..."

required_files=("vercel.json" "api/index.py" "requirements-vercel.txt" "templates" "static")
missing_files=()

for file in "${required_files[@]}"; do
    if [ ! -e "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -ne 0 ]; then
    echo "❌ Missing required files:"
    printf '%s\n' "${missing_files[@]}"
    echo "Please ensure all files are present before deploying."
    exit 1
fi

echo "✅ All required files present"

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

echo "🔧 Vercel CLI ready"

# Create .vercelignore if it doesn't exist
if [ ! -f ".vercelignore" ]; then
    echo "📝 Creating .vercelignore..."
    cat > .vercelignore << EOF
# Development files
__pycache__/
*.pyc
*.pyo
*.pyd
.Python
env/
venv/
.venv/
ENV/
env.bak/
venv.bak/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Project specific
instance/
*.db
.env
.env.local
logs/
ssl/

# Docker
Dockerfile
docker-compose.yml
nginx.conf
.dockerignore

# Deployment scripts
deploy.sh
deploy.bat
deploy-vercel.sh

# Documentation
DEPLOYMENT.md
VERCEL_DEPLOYMENT.md
QUICK_DEPLOY.md
DEPLOYMENT_SUMMARY.md
EOF
fi

echo "📋 Deployment checklist:"
echo "1. ✅ Code prepared"
echo "2. ✅ Vercel CLI installed"
echo "3. ✅ .vercelignore created"
echo ""
echo "🚀 Ready to deploy! Next steps:"
echo ""
echo "1. Push to GitHub:"
echo "   git add ."
echo "   git commit -m 'Prepare for Vercel deployment'"
echo "   git push origin main"
echo ""
echo "2. Deploy to Vercel:"
echo "   vercel"
echo ""
echo "3. Set environment variables in Vercel dashboard:"
echo "   - SECRET_KEY: your-secret-key"
echo "   - FLASK_ENV: production"
echo "   - DATABASE_URL: your-postgresql-connection-string"
echo ""
echo "4. Configure PostgreSQL database (required for Vercel)"
echo "   - Use Vercel Postgres, Neon, Supabase, or Railway"
echo ""
echo "📚 For detailed instructions, see VERCEL_DEPLOYMENT.md"
echo ""
echo "🎉 Happy deploying!"
