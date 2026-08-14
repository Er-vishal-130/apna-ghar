const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const { loginUser, registerUser, getCurrentUser } = require('./controllers/authController');
const { getRecommendations, getPGById, addReview } = require('./controllers/pgController');
const { createBooking, getUserBookings, getOwnerBookings, updateBookingStatus } = require('./controllers/bookingController');
const { getChatHistory } = require('./controllers/chatController');
const { authenticateToken } = require('./middleware/authMiddleware');
const { cacheMiddleware, redisCache } = require('./middleware/redisCache');
const { initSocketService } = require('./services/socketService');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;
const PYTHON_AI_URL = process.env.PYTHON_AI_URL || 'http://127.0.0.1:8000';

app.use(cors());
app.use(express.json());

// Initialize Real-time Socket Service
initSocketService(io);

// Auth Routes
app.post('/api/auth/login', loginUser);
app.post('/api/auth/register', registerUser);
app.get('/api/auth/me', authenticateToken, getCurrentUser);

// PG & AI Recommendation Routes (with Redis Caching Middleware)
app.post('/api/pgs/recommend', cacheMiddleware(60), getRecommendations);
app.get('/api/pgs/:id', getPGById);
app.post('/api/pgs/review', authenticateToken, addReview);

// Booking Routes
app.post('/api/bookings', authenticateToken, createBooking);
app.get('/api/bookings/my', authenticateToken, getUserBookings);
app.get('/api/bookings/owner', authenticateToken, getOwnerBookings);
app.patch('/api/bookings/:id/status', authenticateToken, updateBookingStatus);

// Chat & Message History Routes
app.get('/api/chat/history', authenticateToken, getChatHistory);

// Historical Analytics & Stream Proxy Endpoint
app.get('/api/analytics/dashboard', async (req, res) => {
  try {
    const aiRes = await fetch(`${PYTHON_AI_URL}/analytics/dashboard`);
    if (aiRes.ok) {
      const data = await aiRes.json();
      return res.json({
        ...data,
        redis_stats: redisCache.getStats()
      });
    }
  } catch (e) {}

  return res.json({
    message: 'Analytics data loading from fallback gateway',
    redis_stats: redisCache.getStats()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'node-express-gateway',
    timestamp: new Date().toISOString(),
    redis_cache: redisCache.getStats()
  });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 SmartStays Backend Gateway running on port ${PORT}`);
  console.log(`⚡ Socket.io Real-Time Engine Active`);
  console.log(`🧠 Redis Caching Layer Online`);
  console.log(`=======================================================`);
});
