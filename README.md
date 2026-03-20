# 🎵 SOMKNG - Full-Stack Music Streaming Application

**A modern, production-ready music streaming platform built with React, Next.js, Node.js, Express, and MongoDB.**

[![GitHub](https://img.shields.io/badge/GitHub-SOMKNG-blue?style=flat-square&logo=github)](https://github.com/YOUR_USERNAME/somkng)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green?style=flat-square&logo=node.js)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue?style=flat-square&logo=react)](https://react.dev/)

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js v16+ and npm/yarn
- MongoDB (local or MongoDB Atlas cloud)
- Git

### 1-Minute Setup

```bash
# Clone repository
git clone https://github.com/YOUR_USERNAME/somkng.git
cd somkng

# Run setup script
chmod +x setup.sh
./setup.sh  # On Windows, run: bash setup.sh

# Configure environments
# Edit backend/.env
# Edit frontend/.env.local

# Seed database
cd backend
npm run seed
cd ..

# Terminal 1: Start Backend
cd backend && npm run dev

# Terminal 2: Start Frontend
cd frontend && npm run dev

# Open http://localhost:3000 🎵
```

**Test Credentials:**
- Email: `demo@somkng.com`
- Password: `Demo@123456`

---

## 📋 Features

### 🎵 Music Player
- Play/pause, skip, previous controls
- Volume control
- Progress bar with seek
- Duration display
- Playlist management

### 🔍 Discovery
- Browse all songs with pagination
- Search by title, artist, or album
- Trending songs
- Genre filtering
- Song recommendations

### ❤️ User Library
- Like/unlike songs
- Personal library management
- Liked songs counter
- Quick access

### 📋 Playlists
- Create custom playlists
- Add/remove songs
- Edit playlist details
- Public/private playlists
- Share playlists

### 👤 User Profiles
- User registration & login (JWT Auth)
- Profile customization
- Bio and profile picture
- Follow/unfollow users
- Followers list

### 🔐 Security
- JWT token authentication
- Password hashing (bcryptjs)
- Protected routes
- CORS enabled
- Rate limiting

---

## 🏗️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Next.js 14 | UI & routing |
| **Styling** | Tailwind CSS, Framer Motion | Design & animations |
| **Backend** | Node.js, Express.js | REST API |
| **Database** | MongoDB | Data storage |
| **Authentication** | JWT, bcryptjs | User auth & security |
| **State Management** | Zustand, React Context | Client state |
| **HTTP Client** | Axios | API requests |
| **Hosting** | Vercel, Heroku, Railway | Cloud deployment |

---

## 📁 Project Structure

```
somkng/
├── 📂 backend/                  # Express.js Server
│   ├── src/
│   │   ├── config/              # Database configuration
│   │   ├── models/              # MongoDB schemas
│   │   ├── routes/              # API endpoints
│   │   ├── controllers/          # Business logic
│   │   ├── middleware/           # Auth, validation
│   │   ├── services/             # Data transformation
│   │   └── server.js             # Entry point
│   ├── .env.example              # Environment template
│   ├── package.json
│   └── Procfile                  # Heroku config
│
├── 📂 frontend/                 # Next.js App
│   ├── pages/                    # Page routes
│   ├── components/               # React components
│   ├── context/                  # Context API
│   ├── stores/                   # Zustand stores
│   ├── services/                 # API client
│   ├── styles/                   # CSS
│   ├── .env.example              # Environment template
│   ├── package.json
│   └── vercel.json               # Vercel config
│
├── 📂 database/                 # Database setup
│   ├── schema.sql                # SQL schema
│   └── seed-data.js              # Sample data
│
├── 📜 .gitignore                 # Git ignore rules
├── 📜 setup.sh                   # Setup script
├── 📜 Procfile                   # Heroku config
└── 📜 README.md                  # This file
```

---

## 🔧 Configuration

### Backend Environment Variables (.env)

```bash
NODE_ENV=development
PORT=5000
DATABASE_URL=mongodb://localhost:27017/somkng
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### Frontend Environment Variables (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register      Register new user
POST   /api/auth/login         Login user
POST   /api/auth/refresh       Refresh token
POST   /api/auth/verify        Verify token
```

### Music
```
GET    /api/music              Get all songs
GET    /api/music/:id          Get song details
GET    /api/music/trending     Get trending songs
GET    /api/music/search       Search songs
POST   /api/music              Create song (admin)
PUT    /api/music/:id          Update song (admin)
DELETE /api/music/:id          Delete song (admin)
POST   /api/music/:id/stream   Record stream
```

### Playlists
```
GET    /api/playlists          Get user playlists
POST   /api/playlists          Create playlist
GET    /api/playlists/:id      Get playlist details
PUT    /api/playlists/:id      Update playlist
DELETE /api/playlists/:id      Delete playlist
POST   /api/playlists/:id/songs            Add song
DELETE /api/playlists/:id/songs/:songId    Remove song
```

### User
```
GET    /api/user/profile       Get user profile
PUT    /api/user/profile       Update profile
GET    /api/user/library       Get liked songs
POST   /api/user/library/:id   Like song
DELETE /api/user/library/:id   Unlike song
```

---

## 🚀 Deployment

### Deploy Backend to Heroku

```bash
# Install Heroku CLI and login
heroku login

# Create app
heroku create somkng-api

# Set environment variables
heroku config:set DATABASE_URL=mongodb+srv://...
heroku config:set JWT_SECRET=your-secret-key
heroku config:set CORS_ORIGIN=https://your-frontend.vercel.app

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod

# Set environment variables in Vercel dashboard
# NEXT_PUBLIC_API_URL=https://your-backend.herokuapp.com/api
```

**See [GITHUB_DEPLOYMENT_GUIDE.md](./GITHUB_DEPLOYMENT_GUIDE.md) for detailed deployment instructions.**

---

## 🔌 API Integration Examples

### Get All Songs

```javascript
const response = await fetch('http://localhost:5000/api/music', {
  headers: { 'Authorization': 'Bearer YOUR_TOKEN' }
});
const songs = await response.json();
```

### Create Playlist

```javascript
const response = await fetch('http://localhost:5000/api/playlists', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  body: JSON.stringify({
    name: 'My Playlist',
    description: 'My favorite songs'
  })
});
```

### Search Songs

```javascript
const response = await fetch(
  'http://localhost:5000/api/music/search?q=song+name'
);
const results = await response.json();
```

---

## 🧪 Testing

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **API connection refused** | Ensure backend is running on port 5000 |
| **MongoDB connection error** | Check DATABASE_URL in .env |
| **CORS error** | Verify CORS_ORIGIN matches frontend URL |
| **Token expired** | Token needs refresh, use refresh endpoint |
| **Songs not loading** | Run `npm run seed` to populate database |

---

## 📚 Documentation

- [Backend README](./backend/README.md) - Server setup & API docs
- [Frontend README](./frontend/README.md) - Client setup & components
- [Deployment Guide](./GITHUB_DEPLOYMENT_GUIDE.md) - Complete deployment steps
- [API Documentation](./BACKEND_API_DOCS.md) - Detailed endpoint reference

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/AmazingFeature`
3. **Commit** changes: `git commit -m 'Add AmazingFeature'`
4. **Push** to branch: `git push origin feature/AmazingFeature`
5. **Open** a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

---

## 💬 Support

- 📧 Email: support@somkng.com
- 💻 GitHub Issues: [Create an issue](https://github.com/YOUR_USERNAME/somkng/issues)
- 📖 Documentation: [Wiki](https://github.com/YOUR_USERNAME/somkng/wiki)

---

## 🎯 Roadmap

- [x] Core music player functionality
- [x] User authentication
- [x] Playlist management
- [x] Song search
- [ ] Social features (follow, share)
- [ ] Recommendations engine
- [ ] Music upload (admin)
- [ ] Offline mode
- [ ] Mobile app (React Native)
- [ ] Podcast support
- [ ] Live streaming
- [ ] Payment integration

---

## 👨‍💻 Author

**SOMKNG Development Team**

---

## 🎉 Acknowledgments

- [Spotify](https://www.spotify.com/) - Inspiration
- [React](https://react.dev/) - Frontend framework
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Vercel](https://vercel.com/) - Frontend hosting
- [Heroku](https://www.heroku.com/) - Backend hosting

---

## 📊 Stats

- **Lines of Code**: 3000+
- **Components**: 15+
- **API Endpoints**: 30+
- **Database Models**: 5
- **Features**: 20+

---

**Made with ❤️ for music lovers everywhere 🎵**

⭐ If you like this project, please give it a star! It helps others discover SOMKNG.

---

**Last Updated**: March 2025
**Version**: 1.0.0
