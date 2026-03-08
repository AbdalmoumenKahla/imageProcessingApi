import express, { type Request, type Response } from 'express';
import imageRoutes from './routes/imageRoutes.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api', imageRoutes);

// Root endpoint
app.get('/', (req: Request, res: Response): void => {
  res.json({
    message: 'Image Processing API',
    endpoints: {
      images: '/api/images?filename=<filename>&width=<width>&height=<height>'
    }
  });
});

// Start server only if this file is run directly
const isMainModule = process.argv[1] === __filename;
if (isMainModule) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;
