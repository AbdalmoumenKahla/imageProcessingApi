# Image Processing API

A Node.js API built with Express and TypeScript that processes and resizes images on demand with intelligent caching.

## Features

- 🖼️ Image resizing with custom dimensions
- 💾 Automatic caching of processed images
- ⚡ Fast subsequent access to already-processed images
- 🛡️ Comprehensive error handling
- ✅ Full test coverage with Jasmine and SuperTest
- 📘 TypeScript for type safety
- 🎨 Linted and formatted code

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/AbdalmoumenKahla/imageProcessingApi.git
cd imageProcessingApi
```

2. Install dependencies:

```bash
npm install
```

3. Add your source images:
   - Place original images in the `assets/full` directory
   - The `assets/thumb` directory will be created automatically for processed images

## Project Structure

```
├── src/                     # Source TypeScript files
│   ├── index.ts            # Express server entry point
│   ├── routes/             # Route handlers
│   │   └── imageRoutes.ts
│   └── utils/              # Utility functions
│       └── imageProcessor.ts
├── tests/                   # Test files
│   ├── api/                # API integration tests
│   │   └── imageApi.spec.ts
│   ├── unit/               # Unit tests
│   │   └── imageProcessor.spec.ts
│   └── helpers/            # Test helpers
│       └── reporter.ts
├── dist/                    # Compiled JavaScript files
├── assets/                  # Image storage
│   ├── full/               # Original images
│   └── thumb/              # Processed/cached images
└── spec/                    # Jasmine configuration
```

## Available Scripts

### Build

Compile TypeScript to JavaScript:

```bash
npm run build
```

### Start Server

Start the production server:

```bash
npm start
```

The server will start on `http://localhost:3000`

### Run Tests

Execute all tests:

```bash
npm test
```

### Lint Code

Check code for linting errors:

```bash
npm run lint
```

### Format Code

Format code with Prettier:

```bash
npm run format
```

## API Endpoints

### Root Endpoint

**GET /**

Returns API information and available endpoints.

**Response:**

```json
{
  "message": "Image Processing API",
  "endpoints": {
    "images": "/api/images?filename=<filename>&width=<width>&height=<height>"
  }
}
```

### Image Processing Endpoint

**GET /api/images**

Processes and serves an image with the specified dimensions.

**Query Parameters:**

- `filename` (required): Name of the image file (e.g., "photo.jpg")
- `width` (required): Desired width in pixels (positive integer)
- `height` (required): Desired height in pixels (positive integer)

**Example Request:**

```
http://localhost:3000/api/images?filename=test.jpg&width=300&height=300
```

**Success Response (200):**

- Returns the processed image file
- Content-Type: image/jpeg (or appropriate image type)

**Error Responses:**

400 Bad Request:

```json
{
  "error": "Filename parameter is required"
}
```

```json
{
  "error": "Width parameter is required"
}
```

```json
{
  "error": "Height parameter is required"
}
```

```json
{
  "error": "Width must be a positive number"
}
```

```json
{
  "error": "Height must be a positive number"
}
```

404 Not Found:

```json
{
  "error": "Image file 'nonexistent.jpg' not found"
}
```

## How It Works

1. **First Request**: When you request an image with specific dimensions for the first time:
   - The API validates all parameters
   - Checks if the source image exists in `assets/full`
   - Processes the image using Sharp library
   - Saves the processed image to `assets/thumb` with dimensions in filename (e.g., `test_300x300.jpg`)
   - Serves the processed image

2. **Subsequent Requests**: When you request the same image with same dimensions again:
   - The API checks if the processed image already exists in cache
   - Serves the cached image directly (much faster!)

## Testing

The project includes comprehensive tests:

### API Integration Tests

Located in `tests/api/imageApi.spec.ts`:

- Tests all query parameter validations
- Tests error handling scenarios
- Tests successful image processing
- Tests caching functionality

### Unit Tests

Located in `tests/unit/imageProcessor.spec.ts`:

- Tests the image processing utility functions directly
- Tests parameter validation logic
- Tests image processing with various inputs

## Development

### Adding New Images

Simply add image files to the `assets/full` directory. Supported formats include:

- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- And other formats supported by Sharp

### Code Quality

The project uses:

- **TypeScript**: For type safety and better maintainability
- **ESLint**: For code quality and consistency
- **Prettier**: For code formatting
- **Jasmine**: For testing
- **SuperTest**: For API endpoint testing

## Technologies Used

- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **TypeScript**: Type-safe JavaScript
- **Sharp**: High-performance image processing
- **Jasmine**: Testing framework
- **SuperTest**: HTTP assertion library
- **ESLint**: Code linting
- **Prettier**: Code formatting

## License

ISC

## Author

Abdalmoumen

## Repository

https://github.com/AbdalmoumenKahla/imageProcessingApi
