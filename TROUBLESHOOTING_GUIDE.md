# 🔧 SOMKNG Troubleshooting Guide

Complete solutions for common issues during development and deployment.

---

## 🚀 Deployment Issues

### ❌ Backend Won't Start on Heroku

**Error**: `Application error` or `H10 error - App crashed`

**Solutions**:

```bash
# 1. Check logs
heroku logs --tail

# 2. Common causes
# a) Missing environment variables
heroku config

# b) MongoDB connection issue
heroku config:set DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/somkng

# c) Node version mismatch
heroku buildpacks

# d) Port not exposed
# Make sure backend listens on process.env.PORT

# 3. Restart
heroku restart

# 4. Deploy again
git push heroku main
```

---

### ❌ Frontend Not Loading on Vercel

**Error**: `502 Bad Gateway` or blank page

**Solutions**:

```bash
# 1. Check environment variables on Vercel
# Dashboard → Settings → Environment Variables
# NEXT_PUBLIC_API_URL should be set

# 2. Check build logs
# Dashboard → Deployments → View logs

# 3. Clear cache and redeploy
git push origin main  # Auto-triggers redeploy

# 4. Check API endpoint
# Make sure NEXT_PUBLIC_API_URL points to correct backend

# 5. Hard refresh browser
Ctrl + Shift + R  (or Cmd + Shift + R on Mac)
```

---

### ❌ CORS Error: "Access to XMLHttpRequest blocked by CORS policy"

**Error Message**:
```
Access to XMLHttpRequest at 'https://backend.com/api/music' 
from origin 'https://frontend.com' has been blocked by CORS policy
```

**Solutions**:

```bash
# 1. Check backend CORS_ORIGIN
heroku config:get CORS_ORIGIN

# 2. Update if needed
heroku config:set CORS_ORIGIN=https://somkng-xxxxx.vercel.app

# 3. Redeploy backend
git push heroku main

# 4. Verify in frontend
# frontend/.env.local should have correct API URL
NEXT_PUBLIC_API_URL=https://backend-url/api

# 5. Check backend middleware
# In backend-server.js, verify CORS config:
/*
cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
})
*/

# 6. Restart frontend
# Hard refresh or redeploy on Vercel
```

---

## 🔐 Authentication Issues

### ❌ "401 Unauthorized" Error

**Error**: `{"success": false, "message": "No token provided"}`

**Solutions**:

```bash
# 1. Check token is being stored
# Open browser DevTools → Console:
localStorage.getItem('somkng_token')

# 2. Check token format
# Should be: "eyJhbGciOiJIUzI1NiIs..."

# 3. Check Authorization header
# In API calls, should be: "Authorization: Bearer TOKEN"

# 4. Verify JWT_SECRET matches
heroku config:get JWT_SECRET

# 5. Test login endpoint
curl -X POST https://backend-url/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@somkng.com","password":"Demo@123456"}'

# 6. Check token expiration
# Default: 7 days
# If expired, user needs to login again
```

---

### ❌ "Invalid Token" Error

**Solutions**:

```bash
# 1. Clear localStorage and login again
localStorage.clear()

# 2. Check JWT_SECRET matches on backend and frontend
# They should be the same

# 3. Verify token wasn't tampered with
# Don't modify token in browser

# 4. Check backend logs for JWT errors
heroku logs --tail | grep -i "jwt"

# 5. Refresh token
# If token expired but still valid, use refresh endpoint:
curl -X POST https://backend-url/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"token":"YOUR_TOKEN"}'
```

---

### ❌ Login Button Not Working

**Solutions**:

```bash
# 1. Check browser console for errors
# F12 → Console tab → Look for red errors

# 2. Verify API endpoint
# Frontend .env should have:
NEXT_PUBLIC_API_URL=https://backend-url/api

# 3. Test API directly
curl -X POST https://backend-url/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@somkng.com","password":"Demo@123456"}'

# 4. Check email exists in database
# Login to MongoDB Atlas and verify user exists

# 5. Test credentials
# Default: demo@somkng.com / Demo@123456
```

---

## 🗄️ Database Issues

### ❌ "MongoDB Connection Failed"

**Error**: `MongooseError: connect ECONNREFUSED`

**Solutions**:

```bash
# 1. Check MongoDB is running (local)
# Mac: brew services list | grep mongo
# Windows: Check Services for MongoDB

# 2. Start MongoDB (local)
# Mac: brew services start mongodb-community
# Windows: net start MongoDB

# 3. Check DATABASE_URL
heroku config:get DATABASE_URL

# 4. Verify MongoDB Atlas whitelist
# Go to Network Access in MongoDB Atlas
# Make sure IP is whitelisted (0.0.0.0/0 for all)

# 5. Test connection string
mongosh "mongodb+srv://user:pass@cluster.mongodb.net/somkng"

# 6. Check credentials
# Make sure @ and special characters are URL-encoded
# Use: https://www.urlencoder.org/

# 7. Restart Heroku
heroku restart
```

---

### ❌ "No Songs Appearing"

**Solutions**:

```bash
# 1. Check database is seeded
heroku run node database/seed-data.js

# 2. Verify songs in MongoDB
# Go to MongoDB Atlas → Collections
# Check 'songs' collection has documents

# 3. Test API endpoint
curl https://backend-url/api/music

# 4. Check API response
# Should return: {"success": true, "data": [...]}

# 5. Check frontend is calling API correctly
# Open DevTools → Network tab
# Look for API calls to /api/music

# 6. Reseed if needed
heroku run "node database/seed-data.js"

# 7. Check backend logs
heroku logs --tail | grep -i "music\|song"
```

---

### ❌ "Duplicate Key Error"

**Error**: `E11000 duplicate key error`

**Solutions**:

```bash
# 1. Clear database
# MongoDB Atlas → Collections → Delete all docs

# 2. Reseed
heroku run node database/seed-data.js

# 3. Check unique indexes
# Schema defines unique fields:
# - User: email, username
# - Song: must be unique per album

# 4. Don't create duplicate emails when registering
# Use different emails for each test account

# 5. Drop and recreate collection
# MongoDB Atlas Dashboard:
# Clusters → Collections → Drop Collection
# Then reseed
```

---

## 🎵 Music Player Issues

### ❌ Songs Won't Play

**Error**: `No audio source` or player shows 0:00

**Solutions**:

```bash
# 1. Check browser console for errors
# F12 → Console → Look for audio errors

# 2. Verify audio URL is valid
# Open browser DevTools → Network tab
# Check if audio file is loading

# 3. Check CORS for audio files
# If using external CDN, make sure CORS is enabled

# 4. Test with public audio URL
# Replace audioUrl with: 
https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3

# 5. Check audio format
# Supported: MP3, WAV, OGG
# Not supported: FLAC, ALAC

# 6. Check volume
# Make sure volume slider isn't at 0

# 7. Browser autoplay policy
# Some browsers block autoplay
# Implement click-to-play
```

---

### ❌ Player Controls Not Working

**Solutions**:

```bash
# 1. Check Zustand store is initialized
# Look for player store in frontend-player-store.js

# 2. Verify Redux DevTools (if using)
# Chrome extension: Redux DevTools

# 3. Check state updates
// Test in browser console:
localStorage.getItem('somkng_player')

# 4. Reload page
# Hard refresh (Ctrl+Shift+R)

# 5. Clear browser cache
# DevTools → Application → Clear Storage
```

---

## 🔌 API Issues

### ❌ "404 Not Found"

**Error**: `Cannot POST /api/music`

**Solutions**:

```bash
# 1. Check route exists
# Verify route is defined in backend/src/routes/

# 2. Check spelling
# Routes are case-sensitive
# /api/music (correct) vs /api/Music (wrong)

# 3. Check base URL
# Should include /api/:
https://backend-url/api/music  (correct)
https://backend-url/music      (wrong)

# 4. Test with curl
curl https://backend-url/api/music

# 5. Check server is running
heroku logs --tail

# 6. Restart backend
heroku restart
```

---

### ❌ "422 Unprocessable Entity"

**Error**: `Validation Error` or missing required fields

**Solutions**:

```bash
# 1. Check required fields
# For song creation:
// Required:
- title (string)
- artistId (MongoDB ID)
- duration (number, seconds)
- audioUrl (string, URL)

# 2. Validate data types
// Correct:
{
  "title": "Song",
  "duration": 240,        // Number, not string
  "explicit": false       // Boolean, not string
}

// Wrong:
{
  "title": "Song",
  "duration": "240",      // String instead of number
  "explicit": "true"      // String instead of boolean
}

# 3. Check MongoDB ID format
# Should be 24-character hex string: 507f1f77bcf86cd799439011

# 4. Test with curl
curl -X POST https://backend-url/api/music \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "artistId": "507f1f77bcf86cd799439011",
    "duration": 240,
    "audioUrl": "https://example.com/song.mp3"
  }'
```

---

### ❌ "500 Internal Server Error"

**Error**: `{"success": false, "message": "Internal Server Error"}`

**Solutions**:

```bash
# 1. Check backend logs
heroku logs --tail

# 2. Common causes:
# a) Database connection lost
# b) Unhandled exception in code
# c) Missing environment variable
# d) Invalid MongoDB query

# 3. Check .env variables
heroku config

# 4. Restart backend
heroku restart

# 5. Deploy latest code
git push heroku main

# 6. Enable debug mode
heroku config:set DEBUG=*

# 7. Check Node version
# Backend requires Node 16+
heroku stack
```

---

## 🎨 Frontend Issues

### ❌ Styles Not Applying

**Solutions**:

```bash
# 1. Check Tailwind CSS is installed
# frontend/package.json should have tailwindcss

# 2. Check tailwind.config.js
# Should include pages and components paths

# 3. Check globals.css is imported
// frontend/pages/_app.js should have:
import '../styles/globals.css'

# 4. Clear Next.js cache
rm -rf frontend/.next
npm run dev

# 5. Check class names
# Tailwind is compiled at build time
# Dynamic class names won't work:
// Wrong:
const color = 'green'
<div className={`bg-${color}-500`}>  // Won't work

// Correct:
<div className="bg-green-500">
</div>

# 6. Rebuild
npm run build
npm start
```

---

### ❌ Images Not Loading

**Solutions**:

```bash
# 1. Check image URL
// Correct format:
https://example.com/image.jpg
https://via.placeholder.com/300?text=Song

# 2. Check CORS
// If image is from different domain, ensure CORS is enabled

# 3. Check Next.js Image
// Use next/image for optimization:
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Description"
  width={300}
  height={300}
/>

# 4. Check public folder
// Static images should be in frontend/public/

# 5. Hard refresh
Ctrl + Shift + R
```

---

## 🔍 Debugging Tips

### Enable Debug Mode

**Backend**:
```bash
# Detailed logging
heroku config:set DEBUG=*

# MongoDB queries
heroku config:set DEBUG=somkng:*

# View logs
heroku logs --tail
```

**Frontend**:
```javascript
// Add to components/api.js
console.log('API Call:', method, url, data);
console.log('Response:', response);
```

---

### Browser DevTools

```javascript
// Console commands
localStorage.getItem('somkng_token')           // Check token
Object.keys(localStorage)                       // List all storage
fetch('https://backend-url/api/health')         // Test API
navigator.userAgent                             // Check browser
```

---

## 📋 Checklist Before Deploying

- [ ] All dependencies installed
- [ ] Environment variables set
- [ ] Database connection works locally
- [ ] Backend starts: `npm run dev`
- [ ] Frontend starts: `npm run dev`
- [ ] Can login with test credentials
- [ ] Songs load on homepage
- [ ] Search works
- [ ] Playlists can be created
- [ ] Player plays songs
- [ ] Like/unlike works
- [ ] No console errors
- [ ] No network errors
- [ ] Mobile responsive
- [ ] Code pushed to GitHub
- [ ] Backend deployed to Heroku
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set on services
- [ ] Database seeded in production
- [ ] Live app tested

---

## 🆘 Getting Help

1. **Check these first**:
   - Backend logs: `heroku logs --tail`
   - Frontend logs: Browser DevTools (F12)
   - MongoDB Atlas dashboard

2. **Search for error message** on:
   - Stack Overflow
   - GitHub Issues
   - Express.js docs
   - Next.js docs

3. **Common resource links**:
   - [Express.js Docs](https://expressjs.com/)
   - [Next.js Docs](https://nextjs.org/docs)
   - [MongoDB Docs](https://docs.mongodb.com/)
   - [Mongoose Docs](https://mongoosejs.com/)
   - [JWT.io](https://jwt.io/)

---

**Happy debugging!** 🐛🔧
