# EventHive Vercel Quick Start

## 🚀 Deploy to Vercel in 5 Minutes

### Prerequisites
- GitHub account
- Vercel account (free at vercel.com)
- PostgreSQL database (free options available)

### Step 1: Prepare Your Code
```bash
# Run the deployment helper
.\deploy-vercel.bat    # Windows
./deploy-vercel.sh     # Linux/macOS
```

### Step 2: Push to GitHub
```bash
git add .
git commit -m "Deploy to Vercel"
git push origin main
```

### Step 3: Deploy to Vercel
1. Go to https://vercel.com/dashboard
2. Click "New Project"
3. Import your GitHub repository
4. Deploy!

### Step 4: Set Environment Variables
In Vercel dashboard, add:
- `SECRET_KEY`: any random string
- `FLASK_ENV`: production
- `DATABASE_URL`: your PostgreSQL connection string

### Step 5: Get PostgreSQL Database
**Free Options:**
- **Vercel Postgres**: In Vercel dashboard → Storage
- **Neon**: https://neon.tech (free tier)
- **Supabase**: https://supabase.com (free tier)

### Step 6: Access Your App
Your app will be live at: `https://your-project-name.vercel.app`

## 🔐 Default Login
- **Admin**: belast1526@gmail.com / Shehaab@123
- **Student**: student@college.edu / password123

## 📁 Files Created for Vercel
- `vercel.json` - Vercel configuration
- `api/index.py` - Serverless function entry point
- `requirements-vercel.txt` - Python dependencies
- `deploy-vercel.bat/.sh` - Deployment helpers

## 🆘 Need Help?
See `VERCEL_DEPLOYMENT.md` for detailed instructions.

---
**Ready to deploy? Let's go! 🚀**
