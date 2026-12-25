const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');
const roomsRoutes = require('./routes/rooms');
const mediaRoutes = require('./routes/media');
const setupSocket = require('./services/socketManager');

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const server = http.createServer(app);

// Configure Socket.IO for cross-origin and reconnection support
const io = new Server(server, {
  cors: {
    origin: "*", // Will be tightened in production
    methods: ["GET", "POST"],
    transports: ["websocket", "polling"]
  },
  allowEIO3: true,
  cookie: {}
});

// Middleware
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api', roomsRoutes);
app.use('/api', mediaRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.send('SyncCinema Backend is running.');
});

// Socket.IO integration
setupSocket(io);

// Start server
server.listen(port, () => {
  console.log(`SyncCinema server running on http://localhost:${port}`);
});

module.exports = { app, server, io };
