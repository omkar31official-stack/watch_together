const request = require('supertest');
const { app, server } = require('../server');

describe('SyncCinema API', () => {
  afterAll((done) => {
    server.close(done);
  });

  test('GET /api/media returns list of files', async () => {
    const res = await request(app).get('/api/media');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.media)).toBe(true);
  });

  test('GET /api/stream/:mediaId returns partial content', async () => {
    // get an ID
    const res = await request(app).get('/api/media');
    const mediaId = res.body.media[0].id;
    
    const streamRes = await request(app)
      .get(`/api/stream/${mediaId}`)
      .set('Range', 'bytes=0-100');
    expect(streamRes.statusCode).toBe(206);
    expect(streamRes.headers['content-range']).toBeDefined();
  });
});
