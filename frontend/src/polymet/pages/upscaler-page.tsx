import { useState, useEffect, useCallback } from "react";
import { ImageUploadZone } from "@/polymet/components/image-upload-zone";
import { ImagePreviewCard } from "@/polymet/components/image-preview-card";
import { ResolutionSelector } from "@/polymet/components/resolution-selector";
import { UpscaleProgress } from "@/polymet/components/upscale-progress";
import { DownloadSection } from "@/polymet/components/download-section";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, RefreshCwIcon } from "lucide-react";
import { resolutionOptions } from "@/polymet/data/upscale-data";
import type { ResolutionOption } from "@/polymet/data/upscale-data";
import { upscaleImage } from "@/utils/imageUpscaler";

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  width: number;
  height: number;
}

interface ProcessingJob {
  id: string;
  imageId: string;
  fileName: string;
  progress: number;
  status: "pending" | "processing" | "completed" | "error";
  targetResolution: string;
}

interface CompletedItem {
  id: string;
  fileName: string;
  originalSize: number;
  upscaledSize: number;
  resolution: string;
  downloadUrl: string;
}

type Step = "upload" | "select" | "processing" | "download";

interface UpsaclerPageProps {
  onReset?: () => void;
}

export function UpsaclerPage({ onReset }: UpsaclerPageProps = {}) {
  const [step, setStep] = useState<Step>("upload");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selectedResolution, setSelectedResolution] =
    useState<ResolutionOption | null>(null);
  const [processingJobs, setProcessingJobs] = useState<ProcessingJob[]>([]);
  const [completedItems, setCompletedItems] = useState<CompletedItem[]>([]);

  const handleFilesSelected = (files: File[]) => {
    const newImages = files.map((file) => {
      const preview = URL.createObjectURL(file);
      const img = new Image();
      img.src = preview;

      return new Promise<UploadedImage>((resolve) => {
        img.onload = () => {
          resolve({
            id: Math.random().toString(36).substr(2, 9),
            file,
            preview,
            width: img.width,
            height: img.height,
          });
        };
      });
    });

    Promise.all(newImages).then((loadedImages) => {
      setImages((prev) => [...prev, ...loadedImages]);
    });
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const image = prev.find((img) => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.preview);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const handleStartUpscaling = async () => {
    if (!selectedResolution) return;

    const jobs: ProcessingJob[] = images.map((image) => ({
      id: Math.random().toString(36).substr(2, 9),
      imageId: image.id,
      fileName: image.file.name,
      progress: 0,
      status: "pending" as const,
      targetResolution: selectedResolution.name,
    }));

    setProcessingJobs(jobs);
    setStep("processing");

    // Process images sequentially
    const results: CompletedItem[] = [];
    
    for (let i = 0; i < images.length; i++) {
      const image = images[i];
      const job = jobs[i];
      
      try {
        // Update status to processing
        setProcessingJobs((prev) =>
          prev.map((j) =>
            j.id === job.id ? { ...j, status: "processing" as const } : j
          )
        );

        // Upscale the image
        const result = await upscaleImage(image.file, {
          targetWidth: selectedResolution.width,
          targetHeight: selectedResolution.height,
          quality: 0.95,
          format: 'image/png',
          onProgress: (progress) => {
            setProcessingJobs((prev) =>
              prev.map((j) =>
                j.id === job.id ? { ...j, progress: Math.round(progress) } : j
              )
            );
          },
        });

        // Mark as completed
        setProcessingJobs((prev) =>
          prev.map((j) =>
            j.id === job.id
              ? { ...j, progress: 100, status: "completed" as const }
              : j
          )
        );

        // Add to results
        results.push({
          id: job.id,
          fileName: image.file.name,
          originalSize: image.file.size,
          upscaledSize: result.size,
          resolution: job.targetResolution,
          downloadUrl: result.dataUrl,
        });
      } catch (error) {
        console.error('Upscaling failed:', error);
        setProcessingJobs((prev) =>
          prev.map((j) =>
            j.id === job.id
              ? { ...j, status: "error" as const }
              : j
          )
        );
      }
    }

    // Move to download step
    setCompletedItems(results);
    setStep("download");
  };

  const handleDownloadSingle = (item: CompletedItem) => {
    // Download the upscaled image
    const link = document.createElement("a");
    link.href = item.downloadUrl;
    const fileExt = item.fileName.split('.').pop();
    link.download = `upscaled_${item.fileName.replace(`.${fileExt}`, '')}.png`;
    link.click();
  };

  const handleDownloadAll = () => {
    // In a real app, this would create and download a ZIP file
    console.log("Downloading all images as ZIP");
    alert("In a real app, this would download all images as a ZIP file");
  };

  const handleStartOver = useCallback(() => {
    images.forEach((image) => URL.revokeObjectURL(image.preview));
    setImages([]);
    setSelectedResolution(null);
    setProcessingJobs([]);
    setCompletedItems([]);
    setStep("upload");
    if (onReset) onReset();
  }, [images, onReset]);

  // Expose reset function for external use (like logo click)
  useEffect(() => {
    // Store the reset function globally
    (window as any).__upscalerReset = handleStartOver;

    return () => {
      if ((window as any).__upscalerReset) {
        delete (window as any).__upscalerReset;
      }
    };
  }, [handleStartOver]);

  const canProceedToSelect = images.length > 0;
  const canStartUpscaling = images.length > 0 && selectedResolution !== null;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-bold">AI Image Upscaler</h2>
        <p className="text-lg text-muted-foreground">
          Transform your images to stunning 4K, 8K, or 16K resolution
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2">
        {(["upload", "select", "processing", "download"] as Step[]).map(
          (s, index) => (
            <div key={s} className="flex items-center">
              <div
                className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${step === s ? "bg-primary text-primary-foreground" : ""}
                ${(["upload", "select", "processing", "download"] as Step[]).indexOf(step) > index ? "bg-green-500 text-white" : ""}
                ${(["upload", "select", "processing", "download"] as Step[]).indexOf(step) < index ? "bg-muted text-muted-foreground" : ""}
              `}
              >
                {index + 1}
              </div>
              {index < 3 && (
                <div
                  className={`w-12 h-0.5 ${(["upload", "select", "processing", "download"] as Step[]).indexOf(step) > index ? "bg-green-500" : "bg-muted"}`}
                />
              )}
            </div>
          )
        )}
      </div>

      {/* Upload Step */}
      {step === "upload" && (
        <div className="space-y-6">
          <ImageUploadZone onFilesSelected={handleFilesSelected} />

          {images.length > 0 && (
            <>
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Uploaded Images ({images.length})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {images.map((image) => (
                    <ImagePreviewCard
                      key={image.id}
                      id={image.id}
                      preview={image.preview}
                      fileName={image.file.name}
                      fileSize={image.file.size}
                      width={image.width}
                      height={image.height}
                      onRemove={handleRemoveImage}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  size="lg"
                  onClick={() => setStep("select")}
                  disabled={!canProceedToSelect}
                  className="gap-2"
                >
                  Continue to Resolution Selection
                  <ArrowRightIcon className="w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Select Resolution Step */}
      {step === "select" && (
        <div className="space-y-6">
          <ResolutionSelector
            options={resolutionOptions}
            selected={selectedResolution}
            onSelect={setSelectedResolution}
          />

          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setStep("upload")}
            >
              Back to Upload
            </Button>
            <Button
              size="lg"
              onClick={handleStartUpscaling}
              disabled={!canStartUpscaling}
              className="gap-2"
            >
              Start Upscaling ({images.length}{" "}
              {images.length === 1 ? "image" : "images"})
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Processing Step */}
      {step === "processing" && (
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-semibold">Upscaling in Progress</h3>
            <p className="text-muted-foreground">
              Please wait while we enhance your images...
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {processingJobs.map((job) => (
              <UpscaleProgress
                key={job.id}
                fileName={job.fileName}
                progress={job.progress}
                status={job.status}
                targetResolution={job.targetResolution}
              />
            ))}
          </div>
        </div>
      )}

      {/* Download Step */}
      {step === "download" && (
        <div className="space-y-6">
          <div className="max-w-3xl mx-auto">
            <DownloadSection
              items={completedItems}
              onDownloadSingle={handleDownloadSingle}
              onDownloadAll={handleDownloadAll}
            />
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={handleStartOver}
              className="gap-2"
            >
              <RefreshCwIcon className="w-4 h-4" />
              Start Over
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
