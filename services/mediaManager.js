const fs = require('fs');
const path = require('path');

const mediaDir = path.resolve(process.env.MEDIA_DIR || './media');

// Ensure media directory exists
if (!fs.existsSync(mediaDir)) {
  fs.mkdirSync(mediaDir, { recursive: true });
}

/**
 * Get list of available movie files in the media directory
 */
function getAvailableMedia() {
  try {
    const files = fs.readdirSync(mediaDir);
    return files
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.mp4', '.webm', '.ogg', '.mkv'].includes(ext);
      })
      .map(file => {
        const filePath = path.join(mediaDir, file);
        const stats = fs.statSync(filePath);
        return {
          id: Buffer.from(file).toString('base64'),
          filename: file,
          size: stats.size,
          formattedSize: (stats.size / (1024 * 1024)).toFixed(2) + ' MB'
        };
      });
  } catch (err) {
    console.error('Error reading media directory:', err);
    return [];
  }
}

/**
 * Get file path securely from media ID
 */
function getMediaPath(mediaId) {
  try {
    const filename = Buffer.from(mediaId, 'base64').toString('utf8');
    // Prevent path traversal
    const safeFilename = path.basename(filename);
    const filePath = path.join(mediaDir, safeFilename);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      return filePath;
    }
    return null;
  } catch (err) {
    return null;
  }
}

module.exports = {
  getAvailableMedia,
  getMediaPath,
  mediaDir
};
