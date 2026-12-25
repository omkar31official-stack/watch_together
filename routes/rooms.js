const express = require('express');
const path = require('path');
const { getAvailableMedia, getMediaPath } = require('../services/mediaManager');
const roomManager = require('../services/roomManager');

const router = express.Router();

// Get available media list
router.get('/media', (req, res) => {
  const mediaList = getAvailableMedia();
  res.json({ success: true, media: mediaList });
});

// Create a new room
router.post('/rooms', (req, res) => {
  const { roomName, mediaId, password, maxParticipants, sharedControls, hostName } = req.body;

  if (!mediaId) {
    return res.status(400).json({ success: false, error: 'Media is required.' });
  }

  const mediaPath = getMediaPath(mediaId);
  if (!mediaPath) {
    return res.status(404).json({ success: false, error: 'Selected media file not found.' });
  }

  const movieName = path.basename(mediaPath);

  const { roomId, hostCredential } = roomManager.createRoom({
    roomName,
    mediaId,
    movieName,
    password,
    maxParticipants,
    sharedControls,
    hostName,
    hostSocketId: null // will be bound upon socket connection
  });

  res.json({
    success: true,
    roomId,
    hostCredential,
    invitationUrl: `/room.html?room=${roomId}`
  });
});

// Validate room password or existence
router.get('/rooms/:roomId', (req, res) => {
  const { roomId } = req.params;
  const room = roomManager.getRoom(roomId);

  if (!room) {
    return res.status(404).json({ success: false, error: 'Room not found.' });
  }

  res.json({
    success: true,
    roomName: room.roomName,
    movieName: room.movieName,
    hasPassword: !!room.passwordHash,
    participantCount: room.participants.size,
    maxParticipants: room.maxParticipants
  });
});

module.exports = router;
