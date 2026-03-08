import request from 'supertest';
import app from '../../src/index.js';
import fs from 'fs/promises';
import path from 'path';

describe('Image API Endpoints', () => {
  const testImagePath = path.join(process.cwd(), 'assets', 'full', 'test.jpg');

  beforeAll(async () => {
    // Ensure test image exists
    try {
      await fs.access(testImagePath);
    } catch {
      console.warn('Test image not found. Some tests may fail.');
    }
  });

  describe('GET /api/images', () => {
    it('should return 400 when filename is missing', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ width: '200', height: '200' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Filename parameter is required');
    });

    it('should return 400 when width is missing', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', height: '200' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Width parameter is required');
    });

    it('should return 400 when height is missing', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '200' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Height parameter is required');
    });

    it('should return 400 when width is not a number', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: 'abc', height: '200' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Width must be a positive number');
    });

    it('should return 400 when height is not a number', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '200', height: 'xyz' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Height must be a positive number');
    });

    it('should return 400 when width is zero or negative', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '0', height: '200' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Width must be a positive number');
    });

    it('should return 400 when height is zero or negative', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '200', height: '-100' });

      expect(response.status).toBe(400);
      expect(response.body.error).toContain('Height must be a positive number');
    });

    it('should return 404 when image file does not exist', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'nonexistent.jpg', width: '200', height: '200' });

      expect(response.status).toBe(404);
      expect(response.body.error).toContain('not found');
    });

    it('should return 200 and process image with valid parameters', async () => {
      const response = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '200', height: '200' });

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toContain('image');
    });

    it('should serve cached image on subsequent requests', async () => {
      // First request - processes the image
      const firstResponse = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '300', height: '300' });

      expect(firstResponse.status).toBe(200);

      // Second request - should serve from cache
      const secondResponse = await request(app)
        .get('/api/images')
        .query({ filename: 'test.jpg', width: '300', height: '300' });

      expect(secondResponse.status).toBe(200);
      expect(secondResponse.headers['content-type']).toContain('image');
    });
  });

  describe('GET /', () => {
    it('should return 200 and API information', async () => {
      const response = await request(app).get('/');

      expect(response.status).toBe(200);
      expect(response.body.message).toBeDefined();
      expect(response.body.endpoints).toBeDefined();
    });
  });
});
