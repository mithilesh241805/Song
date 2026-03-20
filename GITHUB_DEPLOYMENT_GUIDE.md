# 🎵 SOMKNG - Complete GitHub & Deployment Guide

## 📚 Table of Contents
1. [GitHub Setup](#github-setup)
2. [Local Development](#local-development)
3. [Backend Deployment](#backend-deployment)
4. [Frontend Deployment](#frontend-deployment)
5. [Database Setup](#database-setup)
6. [Post-Deployment](#post-deployment)

---

## 🐙 GitHub Setup

### Step 1: Initialize Git Repository Locally

```bash
# Navigate to your project directory
cd SOMKNG

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: SOMKNG music streaming app"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click **"New"** or go to [github.com/new](https://github.com/new)
3. Fill in:
   - **Repository name**: `somkng` (or your preferred name)
   - **Description**: "Full-stack music streaming application"
   - **Visibility**: Public (for easy deployment)
   - **Initialize with**: None (you already have files)
4. Click **"Create repository"**

### Step 3: Connect Local Repo to GitHub

```bash
# Add GitHub remote (replace USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/somkng.git

# Verify remote
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Project Structure on GitHub

```
somkng/
├── backend/                    # Express.js server
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   ├── Procfile               # For Heroku deployment
│   └── README.md
│
├── frontend/                   # Next.js application
│   ├── pages/
│   ├── components/
│   ├── context/
│   ├── stores/
│   ├── services/
│   ├── styles/
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json            # For Vercel deployment
│   └── README.md
│
├── database/
│   ├── schema.sql
│   └── seed-data.js
│
├── .gitignore                 # Important!
└── README.md
```

---

## 💻 Local Development

Before deploying, test everything locally:

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your values
# DATABASE_URL=mongodb://localhost:27017/somkng
# JWT_SECRET=your-secret-key-here
# CORS_ORIGIN=http://localhost:3000

# Install MongoDB (if not already installed)
# On Mac: brew install mongodb-community
# On Windows: Download from https://www.mongodb.com/try/download/community

# Start MongoDB service
# On Mac: brew services start mongodb-community
# On Windows: mongod

# Start backend server
npm run dev

# Server should run on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start development server
npm run dev

# App should run on http://localhost:3000
```

### Test Locally

1. Open [http://localhost:3000](http://localhost:3000)
2. Test registration and login
3. Test music playback
4. Test playlists
5. Check console for errors

---

## 🚀 Backend Deployment

### Option 1: Deploy to Heroku (Recommended for Beginners)

**Prerequisites:**
- Heroku account ([heroku.com](https://heroku.com))
- Heroku CLI installed

**Steps:**

```bash
# Login to Heroku
heroku login

# Create Heroku app
heroku create somkng-api
# Note: Heroku will assign a URL like: https://somkng-api-xxxxx.herokuapp.com

# Add MongoDB Atlas (free database service)
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create account and free cluster
# 3. Get connection string

# Set environment variables on Heroku
heroku config:set DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/somkng
heroku config:set JWT_SECRET=your-super-secret-key-min-32-chars
heroku config:set CORS_ORIGIN=https://your-frontend-url.vercel.app
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Open app in browser
heroku open
```

### Option 2: Deploy to Railway.app (Modern Alternative)

**Steps:**

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `somkng` repository
6. Connect MongoDB Atlas database
7. Add environment variables
8. Deploy!

**Environment Variables to Add:**
- `DATABASE_URL`: Your MongoDB connection string
- `JWT_SECRET`: Your secret key
- `CORS_ORIGIN`: Your frontend URL
- `NODE_ENV`: `production`

---

## 🌐 Frontend Deployment

### Deploy to Vercel (Recommended)

**Prerequisites:**
- Vercel account ([vercel.com](https://vercel.com))
- GitHub account connected

**Steps:**

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import your `somkng` GitHub repository
4. Select **Framework**: Next.js
5. Set **Root Directory**: `./frontend`
6. Add **Environment Variables**:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.herokuapp.com/api
   ```
7. Click **"Deploy"**

Vercel will automatically:
- Build your Next.js app
- Deploy on CDN
- Provide URL: `https://somkng-xxxxx.vercel.app`
- Set up auto-deployments on GitHub push

### Deploy to Netlify (Alternative)

1. Go to [netlify.com](https://netlify.com)
2. Connect GitHub account
3. Click **"New site from Git"**
4. Select your repository
5. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
6. Add environment variables
7. Deploy!

---

## 🗄️ Database Setup

### MongoDB Atlas (Free Cloud Database)

**Perfect for SOMKNG because it's free and reliable**

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a **free cluster**
4. Create database user:
   - Username: `somkng_user`
   - Password: Generate strong password
5. Whitelist IP:
   - Click "Network Access"
   - Add IP Address: `0.0.0.0/0` (allows all IPs)
6. Get connection string:
   - Click "Connect"
   - Copy "Connection String"
   - Replace `<password>` with your password
   - Example: `mongodb+srv://somkng_user:password@cluster.mongodb.net/somkng`

7. Use this connection string for:
   - Backend `.env` → `DATABASE_URL`
   - Railway/Heroku environment variable

### Seed Sample Data

```bash
# After deployment, seed your database with sample music
cd backend
node database/seed-data.js

# Or from backend server logs:
npm run seed
```

---

## ✅ Post-Deployment Checklist

### Update Environment Variables

**Frontend (.env on Vercel):**
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com/api
```

**Backend (.env on Heroku/Railway):**
```
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/somkng
JWT_SECRET=your-secret-key
CORS_ORIGIN=https://your-frontend-url.vercel.app
NODE_ENV=production
```

### Test Deployed App

1. Open your **Vercel frontend URL**
2. Register a new account
3. Login and verify authentication
4. Check Music page loads songs
5. Test search functionality
6. Create a playlist
7. Like songs
8. Check browser console for errors

### Fix CORS Issues (if any)

If you see CORS errors:

1. Update `CORS_ORIGIN` in backend to match frontend URL
2. Redeploy backend:
   ```bash
   git push heroku main
   # or
   git push origin main  # for Railway auto-deploy
   ```

### Monitor Deployment

**Heroku:**
```bash
heroku logs --tail
heroku ps:scale web=1
```

**Vercel:**
- Go to Vercel dashboard
- Click your project
- View "Deployments" tab
- Check build logs if issues occur

**Railway:**
- Dashboard shows logs in real-time
- Monitor resource usage

---

## 🔗 Final URLs After Deployment

Your app will be accessible at:

```
Frontend:  https://somkng-xxxxx.vercel.app
Backend:   https://somkng-api-xxxxx.herokuapp.com/api
Database:  MongoDB Atlas (cloud)
```

---

## 📱 Use on Web Browser

### Desktop
1. Open Chrome, Firefox, Safari, or Edge
2. Navigate to your Vercel frontend URL
3. Sign up or login
4. Enjoy SOMKNG! 🎵

### Mobile
1. Open same URL on phone browser
2. App is fully responsive
3. Works on iOS Safari, Android Chrome, etc.

### Progressive Web App (PWA) - Advanced

Add PWA features to make it installable:

```javascript
// frontend/public/manifest.json
{
  "name": "SOMKNG - Music Streaming",
  "short_name": "SOMKNG",
  "description": "Full-stack music streaming application",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1e293b",
  "theme_color": "#22c55e",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check Node version
node --version  # Should be 16+

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check database connection
# Verify DATABASE_URL is correct
```

### Frontend blank page
```bash
# Check API URL in .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Clear Next.js cache
rm -rf .next
npm run dev
```

### CORS errors
```
Error: Access to XMLHttpRequest blocked by CORS policy
```
Fix:
1. Check backend `CORS_ORIGIN` matches frontend URL
2. Ensure authentication header is being sent
3. Verify API endpoint URLs

### Database connection failed
```
MongooseError: connect ECONNREFUSED
```
Fix:
1. Check MongoDB is running (local)
2. Verify DATABASE_URL is correct
3. Check IP whitelist (MongoDB Atlas)

---

## 🎉 You're Done!

Your SOMKNG music streaming app is now:
- ✅ On GitHub
- ✅ Deployed to the cloud
- ✅ Accessible from any web browser
- ✅ Live and working!

**Share your app with friends!** 🎵

---

## 📚 Next Steps (Advanced Features)

- [ ] Add music upload functionality
- [ ] Implement recommendations with ML
- [ ] Add social features (follow users)
- [ ] Create admin dashboard
- [ ] Add payment integration
- [ ] Implement offline mode
- [ ] Add PWA features
- [ ] Write unit tests
- [ ] Set up CI/CD pipeline

---

## 💬 Need Help?

- Check backend logs: `heroku logs --tail`
- Check frontend logs: Browser DevTools (F12)
- Review error messages in console
- Check GitHub Issues for similar problems
