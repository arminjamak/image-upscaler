import { Button } from "@/components/ui/button";
import {
  DownloadIcon,
  PackageIcon,
  ImageIcon,
  CheckCircle2Icon,
} from "lucide-react";

interface DownloadItem {
  id: string;
  fileName: string;
  originalSize: number;
  upscaledSize: number;
  resolution: string;
  downloadUrl: string;
}

interface DownloadSectionProps {
  items: DownloadItem[];
  onDownloadSingle: (item: DownloadItem) => void;
  onDownloadAll: () => void;
}

export function DownloadSection({
  items,
  onDownloadSingle,
  onDownloadAll,
}: DownloadSectionProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const totalOriginalSize = items.reduce(
    (sum, item) => sum + item.originalSize,
    0
  );
  const totalUpscaledSize = items.reduce(
    (sum, item) => sum + item.upscaledSize,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CheckCircle2Icon className="w-5 h-5 text-green-500" />
            Upscaling Complete!
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {items.length} {items.length === 1 ? "image" : "images"} ready for
            download
          </p>
        </div>

        {items.length > 1 && (
          <Button onClick={onDownloadAll} size="lg" className="gap-2">
            <PackageIcon className="w-4 h-4" />
            Download All as ZIP
          </Button>
        )}
      </div>

      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border border-border rounded-lg bg-card hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <ImageIcon className="w-5 h-5 text-green-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate" title={item.fileName}>
                  {item.fileName}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span>{item.resolution}</span>
                  <span>•</span>
                  <span>
                    {formatFileSize(item.originalSize)} →{" "}
                    {formatFileSize(item.upscaledSize)}
                  </span>
                </div>
              </div>
            </div>

            <Button
              onClick={() => onDownloadSingle(item)}
              variant="outline"
              size="sm"
              className="gap-2 flex-shrink-0"
            >
              <DownloadIcon className="w-4 h-4" />
              Download
            </Button>
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="p-4 bg-muted rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Total size:</span>
            <span className="font-medium">
              {formatFileSize(totalOriginalSize)} →{" "}
              {formatFileSize(totalUpscaledSize)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
