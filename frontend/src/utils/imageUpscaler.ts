/**
 * Browser-side image upscaling utility
 * Upscales images to 4K, 8K, or 16K resolution using canvas-based interpolation
 */

export interface UpscaleOptions {
  targetWidth: number;
  targetHeight: number;
  quality?: number; // 0-1, for JPEG quality
  format?: 'image/png' | 'image/jpeg' | 'image/webp';
  onProgress?: (progress: number) => void;
}

export interface UpscaleResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  size: number;
}

/**
 * Upscale an image using high-quality canvas interpolation with bicubic-like algorithm
 */
export async function upscaleImage(
  file: File,
  options: UpscaleOptions
): Promise<UpscaleResult> {
  const {
    targetWidth,
    targetHeight,
    quality = 0.95,
    format = 'image/png',
    onProgress,
  } = options;

  // Load the image
  const img = await loadImage(file);
  onProgress?.(10);

  // Calculate target dimensions maintaining aspect ratio
  let finalWidth: number;
  let finalHeight: number;

  // Use the multiplier to scale proportionally
  // If targetWidth/targetHeight don't match aspect ratio, use the larger multiplier
  const widthMultiplier = targetWidth / img.width;
  const heightMultiplier = targetHeight / img.height;
  const multiplier = Math.max(widthMultiplier, heightMultiplier);

  finalWidth = Math.round(img.width * multiplier);
  finalHeight = Math.round(img.height * multiplier);

  console.log(`Original: ${img.width}x${img.height}, Target: ${finalWidth}x${finalHeight}, Multiplier: ${multiplier.toFixed(2)}x`);
  
  // Use multi-step upscaling for better quality
  const steps = calculateUpscaleSteps(img.width, img.height, finalWidth, finalHeight);
  
  let currentCanvas = createCanvasFromImage(img);
  onProgress?.(20);

  // Perform multi-step upscaling with enhanced quality
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    // Use simple high-quality canvas scaling for large images to prevent crashes
    const isLargeStep = step.width > 4000 || step.height > 4000;
    if (isLargeStep) {
      currentCanvas = upscaleCanvasStepSimple(currentCanvas, step.width, step.height);
    } else {
      currentCanvas = await upscaleCanvasStepEnhancedAsync(currentCanvas, step.width, step.height, (prog) => {
        onProgress?.(20 + (60 * (i + prog / 100) / steps.length));
      });
    }
    onProgress?.(20 + (60 * (i + 1)) / steps.length);
  }

  onProgress?.(85);

  // Apply sharpening to improve perceived quality
  currentCanvas = applySharpen(currentCanvas);
  onProgress?.(90);

  // Convert to blob
  const blob = await canvasToBlob(currentCanvas, format, quality);
  onProgress?.(95);

  // Create data URL
  const dataUrl = await blobToDataUrl(blob);
  onProgress?.(100);

  return {
    blob,
    dataUrl,
    width: currentCanvas.width,
    height: currentCanvas.height,
    size: blob.size,
  };
}

/**
 * Calculate optimal upscaling steps (2x at a time for better quality)
 */
function calculateUpscaleSteps(
  startWidth: number,
  startHeight: number,
  targetWidth: number,
  targetHeight: number
): Array<{ width: number; height: number }> {
  const steps: Array<{ width: number; height: number }> = [];
  
  let currentWidth = startWidth;
  let currentHeight = startHeight;

  // Scale up in steps of 2x until we reach or exceed target
  while (currentWidth < targetWidth || currentHeight < targetHeight) {
    currentWidth = Math.min(currentWidth * 2, targetWidth);
    currentHeight = Math.min(currentHeight * 2, targetHeight);
    steps.push({ width: currentWidth, height: currentHeight });
  }

  // If we overshot, add final step to exact target dimensions
  if (currentWidth !== targetWidth || currentHeight !== targetHeight) {
    steps.push({ width: targetWidth, height: targetHeight });
  }

  return steps;
}

/**
 * Create a canvas from an image element
 */
function createCanvasFromImage(img: HTMLImageElement): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  
  const ctx = canvas.getContext('2d', {
    alpha: true,
    willReadFrequently: false,
  })!;
  
  // Use high-quality image rendering
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  
  ctx.drawImage(img, 0, 0);
  return canvas;
}

/**
 * Lanczos kernel - superior quality for upscaling
 * a=3 for Lanczos3 (best quality/performance tradeoff)
 */
function lanczosKernel(x: number, a: number = 3): number {
  if (x === 0) return 1;
  if (Math.abs(x) >= a) return 0;
  
  const piX = Math.PI * x;
  return (a * Math.sin(piX) * Math.sin(piX / a)) / (piX * piX);
}

/**
 * Simple high-quality canvas upscaling (for large images)
 */
function upscaleCanvasStepSimple(
  sourceCanvas: HTMLCanvasElement,
  targetWidth: number,
  targetHeight: number
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d', {
    alpha: true,
    willReadFrequently: false,
  })!;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(sourceCanvas, 0, 0, targetWidth, targetHeight);

  return canvas;
}

/**
 * Async Lanczos3 upscaling with chunked processing to prevent browser freeze
 */
async function upscaleCanvasStepEnhancedAsync(
  sourceCanvas: HTMLCanvasElement,
  targetWidth: number,
  targetHeight: number,
  onProgress?: (progress: number) => void
): Promise<HTMLCanvasElement> {
  const srcCtx = sourceCanvas.getContext('2d', { willReadFrequently: true })!;
  const srcData = srcCtx.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
  const srcPixels = srcData.data;
  const srcWidth = sourceCanvas.width;
  const srcHeight = sourceCanvas.height;

  const destCanvas = document.createElement('canvas');
  destCanvas.width = targetWidth;
  destCanvas.height = targetHeight;
  const destCtx = destCanvas.getContext('2d', { willReadFrequently: true })!;
  const destData = destCtx.createImageData(targetWidth, targetHeight);
  const destPixels = destData.data;

  const scaleX = srcWidth / targetWidth;
  const scaleY = srcHeight / targetHeight;
  const filterSize = 2; // Lanczos2 for better performance

  // Process in chunks to prevent browser freeze
  const chunkSize = 100; // Process 100 rows at a time
  
  for (let startY = 0; startY < targetHeight; startY += chunkSize) {
    const endY = Math.min(startY + chunkSize, targetHeight);
    
    // Yield to browser between chunks
    await new Promise(resolve => setTimeout(resolve, 0));
    
    // Process chunk
    for (let destY = startY; destY < endY; destY++) {
      for (let destX = 0; destX < targetWidth; destX++) {
        const srcX = (destX + 0.5) * scaleX - 0.5;
        const srcY = (destY + 0.5) * scaleY - 0.5;

        const x0 = Math.floor(srcX);
        const y0 = Math.floor(srcY);

        // For each color channel
        for (let channel = 0; channel < 4; channel++) {
          let sum = 0;
          let weightSum = 0;

          // Sample 4x4 neighborhood for Lanczos2 (faster than 6x6)
          for (let dy = -filterSize + 1; dy <= filterSize; dy++) {
            for (let dx = -filterSize + 1; dx <= filterSize; dx++) {
              const sampleX = Math.min(Math.max(x0 + dx, 0), srcWidth - 1);
              const sampleY = Math.min(Math.max(y0 + dy, 0), srcHeight - 1);

              const srcIdx = (sampleY * srcWidth + sampleX) * 4 + channel;
              const pixelValue = srcPixels[srcIdx];

              const weightX = lanczosKernel(srcX - (x0 + dx), filterSize);
              const weightY = lanczosKernel(srcY - (y0 + dy), filterSize);
              const weight = weightX * weightY;

              sum += pixelValue * weight;
              weightSum += weight;
            }
          }

          const destIdx = (destY * targetWidth + destX) * 4 + channel;
          const value = weightSum > 0 ? sum / weightSum : 0;
          destPixels[destIdx] = Math.max(0, Math.min(255, Math.round(value)));
        }
      }
    }
    
    // Report progress
    onProgress?.(Math.round((endY / targetHeight) * 100));
  }

  destCtx.putImageData(destData, 0, 0);
  return destCanvas;
}

/**
 * Apply unsharp mask to enhance perceived sharpness
 * This helps compensate for the softening effect of interpolation
 */
function applySharpen(canvas: HTMLCanvasElement): HTMLCanvasElement {
  const ctx = canvas.getContext('2d', {
    willReadFrequently: true,
  })!;

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const width = canvas.width;
  const height = canvas.height;

  // Create a copy for the sharpening kernel
  const original = new Uint8ClampedArray(data);

  // Unsharp mask kernel (sharpening)
  // This is a 3x3 kernel that enhances edges
  const sharpenAmount = 0.8; // Increased for more visible detail enhancement
  
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      for (let c = 0; c < 3; c++) { // RGB channels only
        const idx = (y * width + x) * 4 + c;
        
        // Get surrounding pixels
        const center = original[idx];
        const top = original[((y - 1) * width + x) * 4 + c];
        const bottom = original[((y + 1) * width + x) * 4 + c];
        const left = original[(y * width + (x - 1)) * 4 + c];
        const right = original[(y * width + (x + 1)) * 4 + c];
        
        // Apply sharpening kernel
        // Center weight: 5, Surrounding: -1 each
        const sharpened = center * (1 + 4 * sharpenAmount) - 
                         (top + bottom + left + right) * sharpenAmount;
        
        data[idx] = Math.max(0, Math.min(255, sharpened));
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

/**
 * Load an image file into an HTMLImageElement
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

/**
 * Convert canvas to blob
 */
function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create blob from canvas'));
        }
      },
      format,
      quality
    );
  });
}

/**
 * Convert blob to data URL
 */
function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Batch upscale multiple images
 */
export async function upscaleImages(
  files: File[],
  options: UpscaleOptions,
  onImageProgress?: (index: number, progress: number) => void
): Promise<UpscaleResult[]> {
  const results: UpscaleResult[] = [];

  for (let i = 0; i < files.length; i++) {
    const result = await upscaleImage(files[i], {
      ...options,
      onProgress: (progress) => onImageProgress?.(i, progress),
    });
    results.push(result);
  }

  return results;
}

/**
 * Download an upscaled image
 */
export function downloadImage(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Create a ZIP file with multiple images (requires JSZip library)
 */
export async function createZipArchive(
  items: Array<{ blob: Blob; fileName: string }>
): Promise<Blob> {
  // This would require JSZip library
  // For now, we'll just throw an error suggesting the library
  throw new Error('ZIP creation requires JSZip library. Please install it: npm install jszip');
}
