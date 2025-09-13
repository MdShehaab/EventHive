# EventHive - Quick Deployment Guide

## 🚀 One-Click Deployment

### For Windows Users:
```cmd
deploy.bat
```

### For Linux/macOS Users:
```bash
chmod +x deploy.sh
./deploy.sh
```

## 📋 Prerequisites

1. **Docker Desktop** installed and running
2. **Git** (for cloning the repository)

## 🔧 Manual Deployment Steps

### 1. Environment Setup
```bash
# Copy environment template
copy env.example .env

# Edit .env file with your settings
# Important: Change SECRET_KEY and ADMIN_PASSWORD
```

### 2. Deploy with Docker
```bash
# Build and start services
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f
```

### 3. Access Application
- **Main App**: http://localhost
- **Direct Flask**: http://localhost:5000

## 🔐 Default Login Credentials

### Admin Access
- **Email**: belast1526@gmail.com
- **Password**: Shehaab@123

### Student Access
- **Email**: student@college.edu
- **Password**: password123

## 🛠️ Management Commands

### Start Services
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### Restart Services
```bash
docker-compose restart
```

### View Logs
```bash
docker-compose logs -f
```

### Database Management
```bash
# Initialize database
docker-compose exec web python migrate.py init

# Create backup
docker-compose exec web python migrate.py backup

# View statistics
docker-compose exec web python migrate.py stats
```

## 🔧 Configuration

### Environment Variables (.env file)
```env
SECRET_KEY=your-super-secret-key-change-this
FLASK_ENV=production
DATABASE_URL=sqlite:///instance/eventhive.db
ADMIN_EMAIL=admin@eventhive.edu
ADMIN_PASSWORD=change-this-password
```

### Port Configuration
- **HTTP**: Port 80 (nginx)
- **Flask**: Port 5000 (direct access)

## 🐛 Troubleshooting

### Services Won't Start
```bash
# Check logs
docker-compose logs

# Rebuild containers
docker-compose build --no-cache
docker-compose up -d
```

### Port Conflicts
- Change ports in `docker-compose.yml`
- Check if ports 80/5000 are in use

### Database Issues
```bash
# Reset database
docker-compose exec web python migrate.py reset

# Reinitialize
docker-compose exec web python migrate.py init
```

## 📊 Monitoring

### Health Check
- Visit: http://localhost/health

### Service Status
```bash
docker-compose ps
```

### Resource Usage
```bash
docker stats
```

## 🔄 Updates

### Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose build --no-cache
docker-compose up -d
```

## 🆘 Support

If you encounter issues:
1. Check the logs: `docker-compose logs`
2. Verify Docker is running
3. Check port availability
4. Review environment variables

---

**EventHive** - Ready to deploy! 🎉
