import express, { type Request, type Response } from 'express';
import { processImage, validateImageParams } from '../utils/imageProcessor.js';
import path from 'path';

const router = express.Router();

/**
 * GET /api/images
 * Processes and serves an image with specified dimensions
 * Query parameters:
 *   - filename: Name of the image file (required)
 *   - width: Desired width in pixels (required)
 *   - height: Desired height in pixels (required)
 */
router.get('/images', async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate and extract parameters
    const { filename, width, height } = validateImageParams(
      req.query.filename as string | undefined,
      req.query.width as string | undefined,
      req.query.height as string | undefined
    );

    // Process the image
    const result = await processImage({ filename, width, height });

    // Send the processed image
    res.sendFile(path.resolve(result.outputPath));
  } catch (error) {
    if (error instanceof Error) {
      // Determine appropriate status code
      const statusCode = error.message.includes('not found') ? 404 : 400;
      res.status(statusCode).json({
        error: error.message
      });
    } else {
      res.status(500).json({
        error: 'An unexpected error occurred'
      });
    }
  }
});

export default router;
