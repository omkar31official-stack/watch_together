const crypto = require('crypto');

// In-memory room storage
const rooms = new Map();

/**
 * Room structure:
 * {
 *   roomId: string,
 *   roomName: string,
 *   mediaId: string,
 *   movieName: string,
 *   passwordHash: string | null,
 *   maxParticipants: number,
 *   sharedControls: boolean,
 *   hostSocketId: string,
 *   hostCredential: string,
 *   participants: Map<socketId, { name: string, isHost: boolean }>,
 *   playbackState: {
 *     status: 'paused' | 'playing',
 *     currentTime: number,
 *     playbackRate: number,
 *     lastUpdated: number,
 *     revision: number
 *   },
 *   createdAt: number
 * }
 */

function createRoom({ roomName, mediaId, movieName, password, maxParticipants, sharedControls, hostName, hostSocketId }) {
  const roomId = crypto.randomBytes(4).toString('hex'); // 8 char hex ID
  const hostCredential = crypto.randomBytes(16).toString('hex');
  const passwordHash = password ? crypto.createHash('sha256').update(password).digest('hex') : null;

  const room = {
    roomId,
    roomName: roomName || 'Watch Party',
    mediaId,
    movieName,
    passwordHash,
    maxParticipants: parseInt(maxParticipants) || 20,
    sharedControls: sharedControls === true || sharedControls === 'true',
    hostSocketId,
    hostCredential,
    participants: new Map(),
    playbackState: {
      status: 'paused',
      currentTime: 0,
      playbackRate: 1.0,
      lastUpdated: Date.now(),
      revision: 1
    },
    createdAt: Date.now()
  };

  room.participants.set(hostSocketId, {
    name: hostName || 'Host',
    isHost: true
  });

  rooms.set(roomId, room);
  return { roomId, hostCredential };
}

function getRoom(roomId) {
  return rooms.get(roomId);
}

function verifyPassword(room, password) {
  if (!room.passwordHash) return true;
  if (!password) return false;
  const hash = crypto.createHash('sha256').update(password).digest('hex');
  return hash === room.passwordHash;
}

function addParticipant(roomId, socketId, name, isHost = false) {
  const room = rooms.get(roomId);
  if (!room) return false;
  if (room.participants.size >= room.maxParticipants && !room.participants.has(socketId)) {
    return { error: 'Room is full' };
  }
  room.participants.set(socketId, { name, isHost });
  return true;
}

function removeParticipant(socketId) {
  for (const [roomId, room] of rooms.entries()) {
    if (room.participants.has(socketId)) {
      const p = room.participants.get(socketId);
      room.participants.delete(socketId);

      // If host left
      if (room.hostSocketId === socketId) {
        if (room.participants.size > 0) {
          // Assign new host to first remaining participant
          const nextSocketId = room.participants.keys().next().value;
          room.hostSocketId = nextSocketId;
          const nextP = room.participants.get(nextSocketId);
          nextP.isHost = true;
          return { roomId, newHostSocketId: nextSocketId, roomEmpty: false };
        } else {
          // Room empty, delete room
          rooms.delete(roomId);
          return { roomId, roomEmpty: true };
        }
      }

      if (room.participants.size === 0) {
        rooms.delete(roomId);
        return { roomId, roomEmpty: true };
      }

      return { roomId, roomEmpty: false, disconnectedHost: p.isHost };
    }
  }
  return null;
}

function updatePlaybackState(roomId, newState) {
  const room = rooms.get(roomId);
  if (!room) return null;

  room.playbackState = {
    ...room.playbackState,
    ...newState,
    lastUpdated: Date.now(),
    revision: room.playbackState.revision + 1
  };

  return room.playbackState;
}

module.exports = {
  createRoom,
  getRoom,
  verifyPassword,
  addParticipant,
  removeParticipant,
  updatePlaybackState,
  rooms
};
