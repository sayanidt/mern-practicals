const request = require('supertest');
const app = require('./server');

describe('Backend API Testing', () => {
  it('GET /api/status should return 200 and running status', async () => {
    const response = await request(app).get('/api/status');
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'running' });
  });
});
