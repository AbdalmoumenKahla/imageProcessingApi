import {
  processImage,
  validateImageParams
} from '../../src/utils/imageProcessor.js';
import fs from 'fs/promises';
import path from 'path';

describe('Image Processor Utility', () => {
  const testImagePath = path.join(process.cwd(), 'assets', 'full', 'test.jpg');

  beforeAll(async () => {
    // Ensure test image exists
    try {
      await fs.access(testImagePath);
    } catch {
      console.warn('Test image not found. Some tests may fail.');
    }
  });

  describe('validateImageParams', () => {
    it('should throw error when filename is missing', () => {
      expect(() => {
        validateImageParams(undefined, '200', '200');
      }).toThrowError('Filename parameter is required');
    });

    it('should throw error when width is missing', () => {
      expect(() => {
        validateImageParams('test.jpg', undefined, '200');
      }).toThrowError('Width parameter is required');
    });

    it('should throw error when height is missing', () => {
      expect(() => {
        validateImageParams('test.jpg', '200', undefined);
      }).toThrowError('Height parameter is required');
    });

    it('should throw error when width is not a number', () => {
      expect(() => {
        validateImageParams('test.jpg', 'abc', '200');
      }).toThrowError('Width must be a positive number');
    });

    it('should throw error when height is not a number', () => {
      expect(() => {
        validateImageParams('test.jpg', '200', 'xyz');
      }).toThrowError('Height must be a positive number');
    });

    it('should throw error when width is zero', () => {
      expect(() => {
        validateImageParams('test.jpg', '0', '200');
      }).toThrowError('Width must be a positive number');
    });

    it('should throw error when width is negative', () => {
      expect(() => {
        validateImageParams('test.jpg', '-100', '200');
      }).toThrowError('Width must be a positive number');
    });

    it('should throw error when height is zero', () => {
      expect(() => {
        validateImageParams('test.jpg', '200', '0');
      }).toThrowError('Height must be a positive number');
    });

    it('should throw error when height is negative', () => {
      expect(() => {
        validateImageParams('test.jpg', '200', '-100');
      }).toThrowError('Height must be a positive number');
    });

    it('should return validated parameters when all are valid', () => {
      const result = validateImageParams('test.jpg', '200', '300');

      expect(result.filename).toBe('test.jpg');
      expect(result.width).toBe(200);
      expect(result.height).toBe(300);
    });
  });

  describe('processImage', () => {
    it('should throw error when image file does not exist', async () => {
      await expectAsync(
        processImage({
          filename: 'nonexistent.jpg',
          width: 200,
          height: 200
        })
      ).toBeRejectedWithError(/not found/);
    });

    it('should process image successfully with valid parameters', async () => {
      const result = await processImage({
        filename: 'test.jpg',
        width: 250,
        height: 250
      });

      expect(result.outputPath).toBeDefined();
      expect(typeof result.wasProcessed).toBe('boolean');

      // Verify output file exists
      const outputExists = await fs
        .access(result.outputPath)
        .then(() => true)
        .catch(() => false);
      expect(outputExists).toBe(true);
    });

    it('should return existing processed image when called twice', async () => {
      const firstResult = await processImage({
        filename: 'test.jpg',
        width: 350,
        height: 350
      });

      expect(firstResult.wasProcessed).toBe(true);

      const secondResult = await processImage({
        filename: 'test.jpg',
        width: 350,
        height: 350
      });

      expect(secondResult.wasProcessed).toBe(false);
      expect(secondResult.outputPath).toBe(firstResult.outputPath);
    });
  });
});
