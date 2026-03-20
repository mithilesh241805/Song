# 🎵 SOMKNG - Quick Reference Card

## 📋 Files & What They Do

| File | Purpose |
|------|---------|
| `backend-server.js` | Express server entry point |
| `backend-*-routes.js` | API endpoints (auth, music, playlists, user) |
| `backend-*-middleware.js` | Authentication & error handling |
| `backend-models.js` | MongoDB schemas |
| `backend-transform-service.js` | Data transformation layer |
| `backend-package.json` | Backend dependencies |
| `backend-.env.example` | Backend environment template |
| `frontend-*.jsx` | React components |
| `frontend-auth-context.js` | Authentication state |
| `frontend-player-store.js` | Music player state (Zustand) |
| `frontend-api-service.js` | API client |
| `frontend-package.json` | Frontend dependencies |
| `database-seed-data.js` | Sample music data |
| `.gitignore` | Files to ignore in Git |
| `Procfile` | Heroku deployment config |
| `vercel.json` | Vercel deployment config |
| `README.md` | Main project documentation |
| `GITHUB_DEPLOYMENT_GUIDE.md` | Detailed deployment guide |
| `COMPLETE_WEB_DEPLOYMENT_GUIDE.md` | Step-by-step web deployment |

---

## 🚀 Quick Commands

### Local Development

```bash
# Setup
cd backend && npm install && npm run dev          # Terminal 1
cd frontend && npm install && npm run dev         # Terminal 2

# Visit http://localhost:3000
```

### GitHub Upload

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/somkng.git
git push -u origin main
```

### Heroku Deploy (Backend)

```bash
heroku login
heroku create somkng-api
heroku config:set DATABASE_URL=mongodb+srv://...
heroku config:set JWT_SECRET=your-secret
git push heroku main
heroku logs --tail
heroku run node database/seed-data.js
```

### Vercel Deploy (Frontend)

```bash
# 1. Go to vercel.com
# 2. Click "Import Project"
# 3. Select GitHub repository
# 4. Set NEXT_PUBLIC_API_URL environment variable
# 5. Click "Deploy"
```

---

## 🔑 Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/somkng
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_EXPIRE=7d
CORS_ORIGIN=https://somkng-xxxxx.vercel.app
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://somkng-api-xxxxx.herokuapp.com/api
```

---

## 🐙 GitHub

```
Repo: https://github.com/YOUR_USERNAME/somkng
Pages: https://YOUR_USERNAME.github.io/somkng (optional)
```

---

## 📡 APIs (After Deployment)

```
Backend API:   https://somkng-api-xxxxx.herokuapp.com/api
Frontend:      https://somkng-xxxxx.vercel.app
Database:      MongoDB Atlas (cloud)
```

---

## 🔐 Test Credentials

```
Email:    demo@somkng.com
Password: Demo@123456

Email:    lover@somkng.com
Password: Music@123456
```

---

## 📊 API Endpoints (Quick List)

### Auth
- `POST /auth/register` - Register
- `POST /auth/login` - Login
- `POST /auth/refresh` - Refresh token
- `POST /auth/verify` - Verify token

### Music
- `GET /music` - Get all songs
- `GET /music/search?q=...` - Search songs
- `GET /music/trending` - Trending songs
- `GET /music/:id` - Get song details
- `POST /music/:id/stream` - Record play

### Playlists
- `GET /playlists` - Get user playlists
- `POST /playlists` - Create playlist
- `POST /playlists/:id/songs` - Add song
- `DELETE /playlists/:id/songs/:songId` - Remove song

### User
- `GET /user/profile` - Get profile
- `PUT /user/profile` - Update profile
- `GET /user/library` - Get liked songs
- `POST /user/library/:id` - Like song
- `DELETE /user/library/:id` - Unlike song

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| API connection fails | Check backend is running on port 5000 |
| CORS error | Verify CORS_ORIGIN in backend .env |
| No songs showing | Run `heroku run node database/seed-data.js` |
| Token expired | Use refresh endpoint or login again |
| Songs not playing | Check audioUrl is valid |
| Login fails | Verify JWT_SECRET is set |

---

## 📈 Deployment Services

| Service | Use | Free Tier |
|---------|-----|-----------|
| GitHub | Code hosting | ✅ Unlimited |
| Heroku | Backend hosting | ✅ Yes (sleeping) |
| Vercel | Frontend hosting | ✅ Yes |
| MongoDB Atlas | Database | ✅ 512MB |

---

## 🎯 Project Stats

- **Total Files**: 30+
- **Backend Code**: 3000+ lines
- **Frontend Code**: 2000+ lines
- **API Endpoints**: 30+
- **Database Models**: 5
- **React Components**: 10+

---

## 📱 Access Your App

**Desktop**: https://somkng-xxxxx.vercel.app
**Mobile**: Same URL (responsive design)
**Share**: Send URL to anyone!

---

## 🔄 Workflow

```
Local Development
      ↓
Commit & Push to GitHub
      ↓
Backend (Heroku) auto-deploys
Frontend (Vercel) auto-deploys
      ↓
Live on web! 🎉
```

---

## 📞 Quick Help

```bash
# View backend logs
heroku logs --tail

# Restart backend
heroku restart

# Check environment variables
heroku config

# View Vercel logs
# → Vercel dashboard → Deployments → View logs

# Hard refresh frontend
Ctrl + Shift + R (or Cmd + Shift + R on Mac)
```

---

## ✅ Checklist Before Going Live

- [x] Code on GitHub
- [x] Backend deployed to Heroku
- [x] Frontend deployed to Vercel
- [x] Database seeded
- [x] Environment variables set
- [x] Test login works
- [x] Test songs load
- [x] Test playlists work
- [x] Check logs for errors

---

## 🎉 You're Live!

**Congratulations!** Your SOMKNG music streaming app is now:
- ✅ On GitHub (version control)
- ✅ Deployed to Heroku (backend)
- ✅ Deployed to Vercel (frontend)
- ✅ Using MongoDB Atlas (database)
- ✅ Accessible from anywhere!

Share the URL with friends! 🎵

---

**SOMKNG v1.0.0 | March 2025**
