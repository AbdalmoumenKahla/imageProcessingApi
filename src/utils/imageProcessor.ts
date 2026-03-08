import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';

export interface ImageProcessingOptions {
  filename: string;
  width: number;
  height: number;
}

export interface ProcessedImageResult {
  outputPath: string;
  wasProcessed: boolean;
}

/**
 * Processes an image by resizing it to the specified dimensions
 * @param options - The image processing options
 * @returns The path to the processed image and whether it was newly processed
 */
export async function processImage(
  options: ImageProcessingOptions
): Promise<ProcessedImageResult> {
  const { filename, width, height } = options;

  // Define paths
  const inputDir = path.join(process.cwd(), 'assets', 'full');
  const outputDir = path.join(process.cwd(), 'assets', 'thumb');
  const inputPath = path.join(inputDir, filename);

  // Create output filename with dimensions
  const ext = path.extname(filename);
  const nameWithoutExt = path.basename(filename, ext);
  const outputFilename = `${nameWithoutExt}_${width}x${height}${ext}`;
  const outputPath = path.join(outputDir, outputFilename);

  // Validate input image exists
  try {
    await fs.access(inputPath);
  } catch {
    throw new Error(`Image file '${filename}' not found`);
  }

  // Check if processed image already exists
  try {
    await fs.access(outputPath);
    return { outputPath, wasProcessed: false };
  } catch {
    // Image doesn't exist, process it
  }

  // Ensure output directory exists
  await fs.mkdir(outputDir, { recursive: true });

  // Process the image
  try {
    await sharp(inputPath)
      .resize(width, height, {
        fit: 'cover',
        position: 'center'
      })
      .toFile(outputPath);

    return { outputPath, wasProcessed: true };
  } catch (error) {
    throw new Error(
      `Failed to process image: ${error instanceof Error ? error.message : String(error)}`
    );
  }
}

/**
 * Validates image processing parameters
 * @param filename - The filename to validate
 * @param width - The width to validate
 * @param height - The height to validate
 * @throws Error if parameters are invalid
 */
export function validateImageParams(
  filename: string | undefined,
  width: string | undefined,
  height: string | undefined
): { filename: string; width: number; height: number } {
  if (!filename) {
    throw new Error('Filename parameter is required');
  }

  if (!width) {
    throw new Error('Width parameter is required');
  }

  if (!height) {
    throw new Error('Height parameter is required');
  }

  const widthNum = Number(width);
  const heightNum = Number(height);

  if (isNaN(widthNum) || widthNum <= 0) {
    throw new Error('Width must be a positive number');
  }

  if (isNaN(heightNum) || heightNum <= 0) {
    throw new Error('Height must be a positive number');
  }

  return { filename, width: widthNum, height: heightNum };
}
