# ⚡ SOMKNG Performance & Advanced Features Guide

Optimize your SOMKNG app for speed and implement advanced features.

---

## 🚀 Performance Optimization

### Frontend Optimization

#### 1. Image Optimization

```javascript
// Use Next.js Image component for auto-optimization
import Image from 'next/image';

// Before (bad):
<img src="/cover.jpg" alt="Album" />

// After (good):
<Image
  src="/cover.jpg"
  alt="Album"
  width={300}
  height={300}
  priority={false}  // Lazy load by default
  placeholder="blur"  // Blur effect while loading
  onLoadingComplete={(result) => {
    if (result.naturalWidth === 0) {
      // image failed to load
    }
  }}
/>
```

#### 2. Code Splitting

```javascript
// Split large components for better performance
import dynamic from 'next/dynamic';

// Lazy load player
const MusicPlayer = dynamic(() => import('../components/MusicPlayer'), {
  loading: () => <LoadingSpinner />
});

// In page:
export default function Home() {
  return (
    <div>
      <MusicPlayer />  // Loaded only when needed
    </div>
  );
}
```

#### 3. Memoization

```javascript
import { useMemo, useCallback } from 'react';

// Memoize expensive computations
const SongList = ({ songs }) => {
  const sortedSongs = useMemo(
    () => [...songs].sort((a, b) => b.popularity - a.popularity),
    [songs]
  );

  const handlePlay = useCallback((song) => {
    playSong(song);
  }, []);

  return (
    <div>
      {sortedSongs.map(song => (
        <SongCard key={song.id} song={song} onPlay={handlePlay} />
      ))}
    </div>
  );
};

export default SongList;
```

#### 4. API Request Optimization

```javascript
// Debounce search requests
import { useMemo } from 'react';

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

// In search component:
const SearchSongs = () => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (debouncedQuery) {
      musicAPI.searchSongs(debouncedQuery);
    }
  }, [debouncedQuery]);
};
```

#### 5. Caching Strategy

```javascript
// Cache API responses in localStorage
const cachedFetch = async (url, options = {}) => {
  const cacheKey = `cache_${url}`;
  const cached = localStorage.getItem(cacheKey);
  
  // Return cached if valid (1 hour)
  if (cached) {
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp < 3600000) {
      return data;
    }
  }

  // Fetch fresh data
  const response = await fetch(url, options);
  const data = await response.json();
  
  // Cache for next time
  localStorage.setItem(cacheKey, JSON.stringify({
    data,
    timestamp: Date.now()
  }));

  return data;
};
```

### Backend Optimization

#### 1. Database Indexing

```javascript
// In MongoDB Atlas Dashboard:
// Collections → indexes → Create Index

// Or in code:
// backend/src/models/index.js

// Add indexes to frequently queried fields
songSchema.index({ title: 1 });
songSchema.index({ artist: 1 });
songSchema.index({ popularity: -1 });
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ username: 1 }, { unique: true });
playlistSchema.index({ owner: 1 });
```

#### 2. Query Optimization

```javascript
// Bad: N+1 problem
const songs = await Song.find().limit(10);
for (const song of songs) {
  const artist = await Artist.findById(song.artist);
  // Database hit for each song!
}

// Good: Eager loading
const songs = await Song.find()
  .populate('artist')
  .populate('album')
  .limit(10);
```

#### 3. Pagination

```javascript
// Implement pagination to reduce data transfer
router.get('/music', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  const songs = await Song.find()
    .skip(skip)
    .limit(limit)
    .lean();  // .lean() is faster for read-only queries

  const total = await Song.countDocuments();

  res.json({
    data: songs,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  });
});
```

#### 4. Caching with Redis (Advanced)

```javascript
// Install Redis: npm install redis

import redis from 'redis';

const client = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379
});

// Cache trending songs
const getTrendingSongs = async () => {
  const cached = await client.get('trending_songs');
  
  if (cached) {
    return JSON.parse(cached);
  }

  const songs = await Song.find()
    .sort({ popularity: -1 })
    .limit(20);

  // Cache for 1 hour
  await client.setEx('trending_songs', 3600, JSON.stringify(songs));

  return songs;
};
```

#### 5. Compression

```javascript
// Enable compression in backend
import compression from 'compression';

app.use(compression());  // Compress responses

// In package.json, install:
// npm install compression
```

---

## 🆕 Advanced Features

### 1. Recommendations Engine

```javascript
// backend/src/services/recommendationService.js

class RecommendationService {
  // Get recommendations based on liked songs
  static async getRecommendations(userId) {
    const user = await User.findById(userId)
      .populate('likedSongs');

    if (!user.likedSongs.length) {
      // Return trending if no likes
      return await Song.find()
        .sort({ popularity: -1 })
        .limit(10);
    }

    // Find similar songs
    const likedSongs = user.likedSongs;
    const genres = likedSongs.map(s => s.genre);
    const artistIds = likedSongs.map(s => s.artist);

    // Find songs with similar genre or artist
    const recommendations = await Song.find({
      $or: [
        { genre: { $in: genres } },
        { artist: { $in: artistIds } }
      ],
      _id: { $nin: user.likedSongs }
    })
      .sort({ popularity: -1 })
      .limit(20);

    return recommendations;
  }
}

// In routes:
router.get('/recommendations', async (req, res) => {
  const recommendations = await RecommendationService
    .getRecommendations(req.user.id);
  
  res.json({
    success: true,
    data: recommendations
  });
});
```

### 2. Social Features

```javascript
// backend/src/routes/social.js
const express = require('express');
const router = express.Router();

// Follow user
router.post('/follow/:userId', authMiddleware, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    const userToFollow = await User.findById(req.params.userId);

    if (currentUser.following.includes(req.params.userId)) {
      return res.status(409).json({ success: false, message: 'Already following' });
    }

    currentUser.following.push(req.params.userId);
    userToFollow.followers.push(req.userId);

    await currentUser.save();
    await userToFollow.save();

    res.json({ success: true, message: 'Followed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get followers
router.get('/followers/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .populate('followers', 'username email profileImage');

    res.json({
      success: true,
      data: user.followers
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
```

### 3. Notifications (Socket.io)

```javascript
// Install: npm install socket.io
// frontend: npm install socket.io-client

// backend/src/server.js
const http = require('http');
const socketIO = require('socket.io');

const server = http.createServer(app);
const io = socketIO(server, {
  cors: { origin: process.env.CORS_ORIGIN }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Notify when someone likes a song
  socket.on('song-liked', (data) => {
    io.emit('notification', {
      user: data.user,
      action: 'liked',
      song: data.song
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// frontend - Connect to socket
// frontend/context/socketContext.js
import { useEffect } from 'react';
import io from 'socket.io-client';

const socket = io(process.env.NEXT_PUBLIC_API_URL);

export useSocket = () => {
  useEffect(() => {
    socket.on('notification', (data) => {
      console.log('New notification:', data);
      // Show notification to user
    });

    return () => socket.off('notification');
  }, []);

  return socket;
};
```

### 4. Music Upload (Admin)

```javascript
// Install: npm install multer aws-sdk

// backend/src/middleware/upload.js
const multer = require('multer');
const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY,
  secretAccessKey: process.env.AWS_SECRET_KEY
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB max
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('audio/')) {
      return cb(new Error('Only audio files allowed'));
    }
    cb(null, true);
  }
});

const uploadToS3 = async (file) => {
  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `music/${Date.now()}-${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype
  };

  return new Promise((resolve, reject) => {
    s3.upload(params, (err, data) => {
      if (err) reject(err);
      resolve(data.Location);
    });
  });
};

module.exports = { upload, uploadToS3 };

// In routes:
const { upload, uploadToS3 } = require('../middleware/upload');

router.post('/upload', authMiddleware, upload.single('audio'), async (req, res) => {
  try {
    const audioUrl = await uploadToS3(req.file);
    
    res.json({
      success: true,
      audioUrl: audioUrl
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
```

### 5. Analytics & Tracking

```javascript
// backend/src/models/index.js - Add Analytics schema
const analyticsSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  songId: mongoose.Schema.Types.ObjectId,
  action: String, // 'play', 'like', 'search'
  timestamp: { type: Date, default: Date.now }
});

const Analytics = mongoose.model('Analytics', analyticsSchema);

// Track events
router.post('/analytics', async (req, res) => {
  try {
    const { userId, songId, action } = req.body;

    await Analytics.create({
      userId,
      songId,
      action
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get analytics dashboard
router.get('/analytics/dashboard', async (req, res) => {
  try {
    const topSongs = await Analytics.aggregate([
      { $match: { action: 'play' } },
      { $group: { _id: '$songId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const topUsers = await Analytics.aggregate([
      { $group: { _id: '$userId', actions: { $sum: 1 } } },
      { $sort: { actions: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      topSongs,
      topUsers
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
```

### 6. Dark/Light Theme Toggle

```javascript
// frontend/context/themeContext.js
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const saved = localStorage.getItem('somkng_theme') || 'dark';
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const applyTheme = (newTheme) => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(newTheme);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('somkng_theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

// In component:
const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  {theme === 'dark' ? '🌙' : '☀️'}
</button>
```

---

## 📊 Monitoring & Analytics

### Setup Analytics

```javascript
// Use Google Analytics
// npm install react-ga

import ReactGA from 'react-ga';

ReactGA.initialize(process.env.NEXT_PUBLIC_GA_ID);

// Track page views
useEffect(() => {
  ReactGA.pageview(window.location.pathname);
}, []);

// Track events
const trackSongPlay = (songId) => {
  ReactGA.event({
    category: 'Music',
    action: 'Play Song',
    label: songId
  });
};
```

### Setup Error Tracking

```javascript
// Use Sentry for error tracking
// npm install @sentry/nextjs

import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

---

## 🎯 Scalability Roadmap

1. **Phase 1** (Current):
   - Single backend instance
   - Shared MongoDB
   - CDN for static assets

2. **Phase 2** (Growth):
   - Multiple backend instances (load balancing)
   - Redis caching layer
   - Separate read replicas for MongoDB

3. **Phase 3** (Scale):
   - Microservices architecture
   - Message queues (RabbitMQ)
   - Distributed caching
   - Elasticsearch for search

---

**Your SOMKNG app is now optimized and ready to scale!** 🚀
