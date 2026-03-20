# 🎵 SOMKNG - Music Streaming Application

A full-stack music streaming platform built with React/Next.js frontend and Node.js/Express backend with custom music database.

## 📋 Project Overview

**SOMKNG** is a modern music streaming app featuring:
- User authentication & JWT verification
- Custom music database with data transformation layer
- Real-time music playback
- User playlists & library management
- Advanced search functionality
- Responsive UI with smooth animations
- RESTful API with proper data validation

## 🏗️ Architecture

```
SOMKNG/
├── backend/                    # Express.js server
│   ├── src/
│   │   ├── config/            # Database & environment config
│   │   ├── models/            # MongoDB/PostgreSQL schemas
│   │   ├── routes/            # API endpoints
│   │   ├── controllers/        # Business logic
│   │   ├── middleware/         # Auth, validation, error handling
│   │   ├── services/           # Data transformation layer
│   │   ├── utils/              # Helper functions
│   │   └── server.js           # Entry point
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── README.md
│
├── frontend/                   # Next.js application
│   ├── pages/                  # Next.js pages & API routes
│   ├── components/             # React components
│   ├── styles/                 # CSS modules & global styles
│   ├── services/               # API client
│   ├── context/                # React context for state
│   ├── public/                 # Static assets
│   ├── .env.local              # Frontend environment variables
│   ├── package.json
│   └── README.md
│
└── database/
    ├── schema.sql              # Database schema
    └── seed-data.js            # Sample music data
```

## 🚀 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Next.js 14 | UI & routing |
| **Styling** | Tailwind CSS, CSS Modules | Responsive design |
| **Backend** | Node.js, Express.js | REST API |
| **Database** | MongoDB or PostgreSQL | Music & user data |
| **Authentication** | JWT + bcryptjs | Secure user sessions |
| **Data Transform** | Custom transformation layer | Format & structure data |
| **HTTP Client** | Axios | Frontend API calls |
| **Validation** | Joi/Zod | Request validation |

## 📦 Features

### Backend
- ✅ User authentication (Register, Login, JWT)
- ✅ Music CRUD operations
- ✅ Playlist management
- ✅ Data transformation/formatting service
- ✅ Search & filtering
- ✅ Error handling & validation
- ✅ Rate limiting
- ✅ Middleware for auth & CORS

### Frontend
- ✅ Authentication UI (Login/Register)
- ✅ Music player with controls
- ✅ Playlist viewer & creator
- ✅ Search with filters
- ✅ User profile management
- ✅ Library management
- ✅ Responsive mobile design
- ✅ Dark theme with smooth animations

## 🔧 Installation & Setup

### Prerequisites
- Node.js v16+ & npm/yarn
- MongoDB or PostgreSQL
- Git

### Backend Setup

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_URL=mongodb+srv://user:pass@cluster.mongodb.net/somkng
# JWT_SECRET=your-secret-key
# PORT=5000

# 4. Run database migrations/seeds
npm run seed

# 5. Start development server
npm run dev

# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create .env.local file
cp .env.example .env.local

# Edit .env.local with API endpoint
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# 4. Start development server
npm run dev

# App runs on http://localhost:3000
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Music
- `GET /api/music` - Get all songs (with pagination)
- `GET /api/music/:id` - Get song details
- `POST /api/music` - Create new song (admin)
- `PUT /api/music/:id` - Update song (admin)
- `DELETE /api/music/:id` - Delete song (admin)
- `GET /api/music/search` - Search songs

### Playlists
- `GET /api/playlists` - Get user playlists
- `POST /api/playlists` - Create playlist
- `GET /api/playlists/:id` - Get playlist details
- `PUT /api/playlists/:id` - Update playlist
- `DELETE /api/playlists/:id` - Delete playlist
- `POST /api/playlists/:id/songs` - Add song to playlist
- `DELETE /api/playlists/:id/songs/:songId` - Remove song

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/library` - Get liked songs
- `POST /api/user/library/:songId` - Like song
- `DELETE /api/user/library/:songId` - Unlike song

## 🔐 Data Transformation Service

The transformation layer converts raw database records into consistent API responses:

```javascript
// Example: Raw DB record
{
  _id: 123,
  title: "Song Title",
  artist_id: 456,
  duration_ms: 240000
}

// Transformed API response
{
  id: "123",
  name: "Song Title",
  artist: { id: "456", name: "Artist Name" },
  duration: "4:00",
  explicit: false,
  popularity: 85
}
```

## 🎨 Frontend Components

### Core Components
- `<MusicPlayer />` - Playback controls & progress bar
- `<SongCard />` - Display song information
- `<Playlist />` - Show playlist items
- `<SearchBar />` - Search & filter UI
- `<AuthForm />` - Login/Register form
- `<UserProfile />` - User settings & stats

### Pages
- `/` - Homepage/Dashboard
- `/login` - Authentication
- `/search` - Search results
- `/playlists` - User playlists
- `/library` - Liked songs
- `/profile` - User profile

## 📝 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DATABASE_URL=mongodb://localhost:27017/somkng
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=SOMKNG
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Songs Table
```sql
CREATE TABLE songs (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  artist_id UUID REFERENCES artists(id),
  album_id UUID REFERENCES albums(id),
  duration_ms INTEGER NOT NULL,
  explicit BOOLEAN DEFAULT false,
  popularity INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Playlists Table
```sql
CREATE TABLE playlists (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚢 Deployment

### Deploy Backend (Heroku/Railway)
```bash
# Add Procfile
echo "web: npm start" > Procfile

# Deploy
git push heroku main
```

### Deploy Frontend (Vercel)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)
- [REST API Design](https://restfulapi.net/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🤝 Contributing

Contributions welcome! Please follow these steps:
1. Fork the repo
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

MIT License - feel free to use for personal and commercial projects.

## 💡 Next Steps

1. Set up backend with Express server
2. Configure MongoDB/PostgreSQL connection
3. Implement JWT authentication
4. Create music database with sample data
5. Build REST API endpoints
6. Develop React components
7. Integrate frontend with backend API
8. Add testing suite
9. Deploy to production

---

**Happy coding! 🎵**
