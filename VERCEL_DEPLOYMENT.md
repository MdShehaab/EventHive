# EventHive Vercel Deployment Guide

## 🚀 Deploy EventHive to Vercel

This guide will help you deploy your EventHive application to Vercel, a modern cloud platform for serverless functions.

## 📋 Prerequisites

1. **GitHub Account** - Your code needs to be in a GitHub repository
2. **Vercel Account** - Sign up at https://vercel.com
3. **PostgreSQL Database** - Vercel doesn't support SQLite, so we'll use PostgreSQL

## 🗄️ Database Setup

### Option 1: Vercel Postgres (Recommended)
1. Go to your Vercel dashboard
2. Navigate to the "Storage" tab
3. Click "Create Database" → "Postgres"
4. Choose a name for your database
5. Copy the connection string

### Option 2: External PostgreSQL
- **Neon** (Free tier): https://neon.tech
- **Supabase** (Free tier): https://supabase.com
- **Railway** (Free tier): https://railway.app

## 🚀 Deployment Steps

### Step 1: Prepare Your Repository

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Ensure you have these files in your repository:**
   - `vercel.json` ✅
   - `api/index.py` ✅
   - `requirements-vercel.txt` ✅
   - `templates/` folder ✅
   - `static/` folder ✅

### Step 2: Deploy to Vercel

1. **Go to Vercel Dashboard:**
   - Visit https://vercel.com/dashboard
   - Click "New Project"

2. **Import from GitHub:**
   - Select your EventHive repository
   - Click "Import"

3. **Configure Project:**
   - **Framework Preset**: Other
   - **Root Directory**: Leave as is
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty

4. **Environment Variables:**
   Add these environment variables in Vercel:
   ```
   SECRET_KEY=your-super-secret-key-change-this
   FLASK_ENV=production
   DATABASE_URL=your-postgresql-connection-string
   ```

5. **Deploy:**
   - Click "Deploy"
   - Wait for deployment to complete

### Step 3: Configure Database

1. **Update Database URL:**
   - Go to your Vercel project settings
   - Navigate to "Environment Variables"
   - Update `DATABASE_URL` with your PostgreSQL connection string

2. **Initialize Database:**
   - The database will be automatically initialized when the app first runs
   - Sample data will be created automatically

## 🔧 Configuration Files

### vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/index.py",
      "use": "@vercel/python"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "api/index.py"
    }
  ]
}
```

### Environment Variables
```env
SECRET_KEY=your-super-secret-key
FLASK_ENV=production
DATABASE_URL=postgresql://username:password@host:port/database
```

## 🌐 Access Your Application

After deployment, your application will be available at:
- **Production URL**: `https://your-project-name.vercel.app`
- **Custom Domain**: Configure in Vercel dashboard

## 🔐 Default Login Credentials

- **Admin**: belast1526@gmail.com / Shehaab@123
- **Student**: student@college.edu / password123

## 🛠️ Management

### Update Application
1. Push changes to GitHub
2. Vercel automatically redeploys

### View Logs
1. Go to Vercel dashboard
2. Select your project
3. Click "Functions" tab
4. View logs for debugging

### Environment Variables
1. Go to project settings
2. Navigate to "Environment Variables"
3. Add/update variables as needed

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error:**
- Check your `DATABASE_URL` environment variable
- Ensure PostgreSQL database is accessible
- Verify connection string format

**Build Errors:**
- Check `requirements-vercel.txt` for missing dependencies
- Ensure all files are in the correct locations
- Check Vercel build logs

**Static Files Not Loading:**
- Ensure `static/` folder is in the root directory
- Check file paths in templates

### Debug Steps

1. **Check Vercel Logs:**
   - Go to Functions tab in Vercel dashboard
   - Click on function logs

2. **Test Locally:**
   ```bash
   vercel dev
   ```

3. **Check Environment Variables:**
   - Verify all required variables are set
   - Check variable names and values

## 📊 Performance

### Vercel Benefits
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Serverless scaling
- ✅ Zero configuration
- ✅ Git-based deployments

### Optimization Tips
- Use Vercel's Edge Functions for better performance
- Optimize images and static assets
- Implement caching strategies
- Monitor performance in Vercel dashboard

## 🔄 Updates and Maintenance

### Regular Updates
1. Push changes to GitHub
2. Vercel automatically redeploys
3. Monitor deployment status

### Database Backups
- Set up automated backups for your PostgreSQL database
- Export data regularly
- Test restore procedures

## 🆘 Support

### Vercel Support
- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/vercel/discussions
- Support: https://vercel.com/support

### EventHive Support
- Check logs in Vercel dashboard
- Verify environment variables
- Test API endpoints

## 🎉 Success!

Your EventHive application is now live on Vercel! 

**Next Steps:**
1. Test all functionality
2. Configure custom domain (optional)
3. Set up monitoring and alerts
4. Share your application with users

---

**EventHive on Vercel** - Deploy with confidence! 🚀
