const fs = require('fs');
const { getMediaPath } = require('./mediaManager');
const roomManager = require('./roomManager');

function setupSocket(io) {
  io.on('connection', (socket) => {
    socket.on('join-room', ({ roomId, name, password, isHost, hostCredential }) => {
      const room = roomManager.getRoom(roomId);
      if (!room) {
        socket.emit('error-message', 'Room not found or expired.');
        return;
      }

      if (!roomManager.verifyPassword(room, password)) {
        socket.emit('error-message', 'Incorrect room password.');
        return;
      }

      if (isHost) {
        if (hostCredential !== room.hostCredential) {
          socket.emit('error-message', 'Invalid host credentials.');
          return;
        }
        room.hostSocketId = socket.id;
      }

      const res = roomManager.addParticipant(roomId, socket.id, name, isHost);
      if (res && res.error) {
        socket.emit('error-message', res.error);
        return;
      }

      socket.join(roomId);
      socket.data.roomId = roomId;
      socket.data.name = name;

      // Send initial state to viewer
      socket.emit('room-joined', {
        roomId: room.roomId,
        roomName: room.roomName,
        movieName: room.movieName,
        mediaId: room.mediaId,
        isHost: room.hostSocketId === socket.id,
        sharedControls: room.sharedControls,
        playbackState: room.playbackState,
        participants: Array.from(room.participants.entries()).map(([id, p]) => ({ id, ...p }))
      });

      // Broadcast participant list update & join message
      io.to(roomId).emit('participants-update', Array.from(room.participants.entries()).map(([id, p]) => ({ id, ...p })));
      io.to(roomId).emit('chat-message', {
        sender: 'System',
        text: `${name} joined the watch party.`,
        timestamp: Date.now(),
        isSystem: true
      });
    });

    socket.on('playback-action', ({ roomId, action, currentTime, status, playbackRate }) => {
      const room = roomManager.getRoom(roomId);
      if (!room) return;

      // Permission check: only host can control playback unless sharedControls is true
      const isHost = room.hostSocketId === socket.id;
      if (!isHost && !room.sharedControls) {
        socket.emit('error-message', 'Only the host can control playback.');
        return;
      }

      const newState = roomManager.updatePlaybackState(roomId, {
        status: status || room.playbackState.status,
        currentTime: currentTime !== undefined ? currentTime : room.playbackState.currentTime,
        playbackRate: playbackRate !== undefined ? playbackRate : room.playbackState.playbackRate
      });

      // Broadcast to all clients in room including sender
      io.to(roomId).emit('playback-sync', {
        action,
        ...newState,
        senderId: socket.id
      });
    });

    socket.on('chat-message', ({ roomId, text }) => {
      const room = roomManager.getRoom(roomId);
      if (!room) return;

      const cleanText = String(text).trim().slice(0, 500);
      if (!cleanText) return;

      const message = {
        sender: socket.data.name || 'Anonymous',
        text: cleanText,
        timestamp: Date.now(),
        isHost: room.hostSocketId === socket.id
      };

      io.to(roomId).emit('chat-message', message);
    });

    socket.on('disconnect', () => {
      const result = roomManager.removeParticipant(socket.id);
      if (result && !result.roomEmpty) {
        const { roomId, newHostSocketId } = result;
        const room = roomManager.getRoom(roomId);
        if (room) {
          io.to(roomId).emit('participants-update', Array.from(room.participants.entries()).map(([id, p]) => ({ id, ...p })));
          io.to(roomId).emit('chat-message', {
            sender: 'System',
            text: `${socket.data.name || 'A participant'} left the watch party.`,
            timestamp: Date.now(),
            isSystem: true
          });

          if (newHostSocketId) {
            io.to(roomId).emit('host-changed', { newHostSocketId });
          }
        }
      }
    });
  });
}

module.exports = setupSocket;
