export interface ResolutionOption {
  id: string;
  name: string;
  width: number;
  height: number;
  description: string;
  multiplier: number;
  estimatedTime: string;
}

export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  originalWidth: number;
  originalHeight: number;
  size: number;
}

export interface UpscaleJob {
  id: string;
  imageId: string;
  resolution: ResolutionOption;
  status: "pending" | "processing" | "completed" | "error";
  progress: number;
  resultUrl?: string;
}

export const resolutionOptions: ResolutionOption[] = [
  {
    id: "4k",
    name: "4K Ultra HD",
    width: 3840,
    height: 2160,
    description: "Perfect for 4K displays and TVs",
    multiplier: 4,
    estimatedTime: "2-3 minutes",
  },
  {
    id: "8k",
    name: "8K Ultra HD",
    width: 7680,
    height: 4320,
    description: "Professional quality for large prints",
    multiplier: 8,
    estimatedTime: "5-7 minutes",
  },
  {
    id: "16k",
    name: "16K Cinema",
    width: 15360,
    height: 8640,
    description: "Maximum quality for cinema and billboards",
    multiplier: 16,
    estimatedTime: "10-15 minutes",
  },
];

export const supportedFormats = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const maxFileSize = 50 * 1024 * 1024; // 50MB
