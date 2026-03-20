// backend/src/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const musicRoutes = require('./routes/music');
const playlistRoutes = require('./routes/playlists');
const userRoutes = require('./routes/user');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const authMiddleware = require('./middleware/auth');

// Import database connection
const connectDB = require('./config/database');

// Create Express app
const app = express();

// Connect to database
connectDB();

// ==================== MIDDLEWARE ====================

// Security middleware
app.use(helmet());
app.use(mongoSanitize());

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Logging middleware
app.use(morgan('dev'));

// Request timing middleware
app.use((req, res, next) => {
  req.startTime = Date.now();
  next();
});

// ==================== ROUTES ====================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'SOMKNG API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Public routes (no auth required)
app.use('/api/auth', authRoutes);

// Protected routes (auth required)
app.use('/api/music', musicRoutes);
app.use('/api/playlists', authMiddleware, playlistRoutes);
app.use('/api/user', authMiddleware, userRoutes);

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'SOMKNG Music Streaming API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      music: '/api/music',
      playlists: '/api/playlists',
      user: '/api/user',
      health: '/api/health'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// ==================== ERROR HANDLING ====================

// Global error handler (must be last)
app.use(errorHandler);

// ==================== SERVER STARTUP ====================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║                                    ║
║   🎵 SOMKNG API Server Started 🎵 ║
║                                    ║
║   Environment: ${NODE_ENV.padEnd(20)}║
║   Port: ${PORT.toString().padEnd(27)}║
║   URL: http://localhost:${PORT.toString().padEnd(14)}║
║                                    ║
╚════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

module.exports = app;
