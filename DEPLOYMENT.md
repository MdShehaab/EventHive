# EventHive Deployment Guide

This guide provides comprehensive instructions for deploying the EventHive application in various environments.

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git (for cloning the repository)
- Basic knowledge of command line operations

### Local Development Deployment

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eventhive
   ```

2. **Run the deployment script**
   
   **On Linux/macOS:**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```
   
   **On Windows:**
   ```cmd
   deploy.bat
   ```

3. **Access the application**
   - Main application: http://localhost
   - Direct Flask app: http://localhost:5000

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. **Configure environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your production settings
   ```

2. **Deploy with Docker Compose**
   ```bash
   docker-compose up -d
   ```

3. **Check service status**
   ```bash
   docker-compose ps
   ```

### Manual Docker Build

1. **Build the image**
   ```bash
   docker build -t eventhive .
   ```

2. **Run the container**
   ```bash
   docker run -d \
     --name eventhive \
     -p 5000:5000 \
     -e SECRET_KEY=your-secret-key \
     -e FLASK_ENV=production \
     -v $(pwd)/instance:/app/instance \
     eventhive
   ```

## ☁️ Cloud Deployment

### AWS EC2 Deployment

1. **Launch an EC2 instance**
   - Choose Ubuntu 20.04 LTS or later
   - Select t2.micro or larger instance
   - Configure security group to allow HTTP (80) and HTTPS (443)

2. **Connect to your instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Docker and Docker Compose**
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose -y
   sudo usermod -aG docker ubuntu
   ```

4. **Deploy the application**
   ```bash
   git clone <your-repository>
   cd eventhive
   ./deploy.sh
   ```

### DigitalOcean App Platform

1. **Connect your GitHub repository**
2. **Configure build settings:**
   - Build Command: `pip install -r requirements.txt`
   - Run Command: `gunicorn --bind 0.0.0.0:$PORT app:app`
3. **Set environment variables:**
   - `SECRET_KEY`: Your secret key
   - `FLASK_ENV`: production
   - `DATABASE_URL`: Your database URL

### Heroku Deployment

1. **Install Heroku CLI**
2. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

3. **Create Procfile**
   ```
   web: gunicorn app:app
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `SECRET_KEY` | Flask secret key | `your-secret-key-here` | Yes |
| `FLASK_ENV` | Flask environment | `development` | No |
| `DATABASE_URL` | Database connection string | `sqlite:///eventhive.db` | No |
| `ADMIN_EMAIL` | Admin email | `admin@eventhive.edu` | No |
| `ADMIN_PASSWORD` | Admin password | `change-this-password` | Yes |

### Database Configuration

The application uses SQLite by default. For production, consider using PostgreSQL or MySQL:

**PostgreSQL:**
```bash
DATABASE_URL=postgresql://username:password@localhost/eventhive
```

**MySQL:**
```bash
DATABASE_URL=mysql://username:password@localhost/eventhive
```

## 🔒 Security Considerations

### Production Security Checklist

- [ ] Change default `SECRET_KEY`
- [ ] Use strong admin passwords
- [ ] Enable HTTPS in production
- [ ] Configure firewall rules
- [ ] Regular security updates
- [ ] Database backups
- [ ] Monitor logs

### SSL/HTTPS Setup

1. **Obtain SSL certificates** (Let's Encrypt recommended)
2. **Update nginx.conf** with SSL configuration
3. **Update docker-compose.yml** to mount SSL certificates

## 📊 Monitoring and Maintenance

### Health Checks

The application includes health check endpoints:
- `/health` - Basic health check
- Application logs via `docker-compose logs`

### Backup Strategy

1. **Database backup**
   ```bash
   docker-compose exec web sqlite3 /app/instance/eventhive.db ".backup /app/backup.db"
   ```

2. **Automated backups** (cron job example)
   ```bash
   0 2 * * * docker-compose exec web sqlite3 /app/instance/eventhive.db ".backup /app/backup-$(date +\%Y\%m\%d).db"
   ```

### Updates and Maintenance

1. **Update application**
   ```bash
   git pull origin main
   docker-compose build --no-cache
   docker-compose up -d
   ```

2. **Database migrations**
   ```bash
   docker-compose exec web python -c "from app import init_db; init_db()"
   ```

## 🐛 Troubleshooting

### Common Issues

**Services won't start:**
```bash
docker-compose logs
```

**Database connection issues:**
- Check `DATABASE_URL` in `.env`
- Ensure database file permissions

**Port conflicts:**
- Change ports in `docker-compose.yml`
- Check if ports 80/5000 are in use

**Permission issues:**
```bash
sudo chown -R $USER:$USER instance/
```

### Logs and Debugging

**View application logs:**
```bash
docker-compose logs -f web
```

**View nginx logs:**
```bash
docker-compose logs -f nginx
```

**Access container shell:**
```bash
docker-compose exec web bash
```

## 📈 Performance Optimization

### Production Optimizations

1. **Use production WSGI server** (Gunicorn included)
2. **Enable nginx caching** for static files
3. **Use CDN** for static assets
4. **Database indexing** for large datasets
5. **Load balancing** for high traffic

### Scaling

**Horizontal scaling:**
```yaml
# docker-compose.yml
services:
  web:
    # ... existing config
    deploy:
      replicas: 3
```

## 🆘 Support

For deployment issues:
1. Check the logs: `docker-compose logs`
2. Verify environment variables
3. Ensure all prerequisites are installed
4. Check firewall and port configurations

## 📝 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Flask Deployment Guide](https://flask.palletsprojects.com/en/2.3.x/deploying/)
- [Nginx Configuration](https://nginx.org/en/docs/)

---

**EventHive** - Deploy with confidence! 🚀
