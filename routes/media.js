const express = require('express');
const fs = require('fs');
const path = require('path');
const { getMediaPath } = require('../services/mediaManager');
const roomManager = require('../services/roomManager');

const router = express.Router();

// Stream video with HTTP Range request support
router.get('/stream/:mediaId', (req, res) => {
  const { mediaId } = req.params;
  const filePath = getMediaPath(mediaId);

  if (!filePath) {
    return res.status(404).send('Media file not found.');
  }

  try {
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    const ext = path.extname(filePath).toLowerCase();
    let contentType = 'video/mp4';
    if (ext === '.webm') contentType = 'video/webm';
    else if (ext === '.ogg') contentType = 'video/ogg';
    else if (ext === '.mkv') contentType = 'video/x-matroska';

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      if (start >= fileSize || start < 0 || end >= fileSize) {
        res.setHeader('Content-Range', `bytes */${fileSize}`);
        return res.status(416).send('Requested Range Not Satisfiable');
      }

      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(filePath, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': contentType,
      };

      res.writeHead(206, head);
      file.pipe(res);

      file.on('error', (err) => {
        console.error('File stream error:', err);
        if (!res.headersSent) res.status(500).send('Streaming error');
      });
    } else {
      const head = {
        'Content-Length': fileSize,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
      };
      res.writeHead(200, head);
      fs.createReadStream(filePath).pipe(res);
    }
  } catch (err) {
    console.error('Streaming error:', err);
    res.status(500).send('Internal streaming error');
  }
});

module.exports = router;
