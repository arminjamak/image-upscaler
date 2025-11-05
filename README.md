# AI Image Upscaler

A browser-based image upscaling application that allows users to upscale images to 4K, 8K, or 16K resolution entirely client-side, with no server communication required.

## Features

- **Multiple Resolution Options**: Upscale to 4K (3840x2160), 8K (7680x4320), or 16K (15360x8640)
- **Batch Processing**: Upload and process multiple images at once
- **Client-Side Processing**: All upscaling happens in the browser using Canvas API
- **High-Quality Interpolation**: Multi-step upscaling for better quality
- **Progress Tracking**: Real-time progress updates for each image
- **No Server Required**: 100% browser-based, your images never leave your device

## Technology Stack

- **Frontend**: React 19 + TypeScript + Vite
- **UI Components**: Radix UI + Tailwind CSS
- **Image Processing**: HTML5 Canvas API with high-quality interpolation
- **Routing**: React Router

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

```bash
npm run build
```

The built files will be in the `dist` directory.

## How It Works

### Image Upscaling Algorithm

The upscaling process uses a multi-step approach for better quality:

1. **Load Image**: The original image is loaded into an HTMLImageElement
2. **Multi-Step Scaling**: Instead of scaling directly to the target resolution, the image is scaled in steps of 2x
3. **High-Quality Interpolation**: Each step uses Canvas2D's high-quality image smoothing (`imageSmoothingQuality: 'high'`)
4. **Final Output**: The result is converted to a PNG blob with 95% quality

### Supported Formats

- Input: JPEG, PNG, WebP
- Output: PNG (for maximum quality)

### File Size Limits

- Maximum file size: 50MB per image
- No limit on number of images (processed sequentially to avoid memory issues)

## Project Structure

```
frontend/
├── src/
│   ├── polymet/
│   │   ├── components/      # UI components
│   │   │   ├── image-upload-zone.tsx
│   │   │   ├── image-preview-card.tsx
│   │   │   ├── resolution-selector.tsx
│   │   │   ├── upscale-progress.tsx
│   │   │   └── download-section.tsx
│   │   ├── layouts/         # Layout components
│   │   │   └── upscaler-layout.tsx
│   │   ├── pages/           # Page components
│   │   │   ├── upscaler-page.tsx
│   │   │   ├── about-page.tsx
│   │   │   ├── help-page.tsx
│   │   │   └── privacy-page.tsx
│   │   └── data/            # Data and types
│   │       └── upscale-data.ts
│   ├── utils/
│   │   └── imageUpscaler.ts # Core upscaling logic
│   ├── components/          # Shared UI components
│   └── App.tsx              # Main app component
├── package.json
└── vite.config.ts
```

## Usage

1. **Upload Images**: Drag and drop or click to select one or multiple images
2. **Select Resolution**: Choose from 4K, 8K, or 16K
3. **Start Upscaling**: Click "Start Upscaling" to begin processing
4. **Download**: Download individual images or all at once

## Performance Considerations

- **Memory Usage**: Large images (especially 16K) require significant memory. The browser may crash if too many large images are processed simultaneously.
- **Processing Time**: 
  - 4K: ~2-3 minutes per image
  - 8K: ~5-7 minutes per image
  - 16K: ~10-15 minutes per image
- **Sequential Processing**: Images are processed one at a time to avoid memory issues

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ⚠️ Limited support (may crash on large images due to memory constraints)

## Future Enhancements

- [ ] Add ZIP download for batch downloads
- [ ] Implement WebGL-based upscaling for better performance
- [ ] Add more interpolation algorithms (Lanczos, etc.)
- [ ] Support for custom target resolutions
- [ ] Image quality comparison slider
- [ ] WebWorker-based processing for better UI responsiveness

## License

MIT
