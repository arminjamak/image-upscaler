import { XIcon, FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImagePreviewCardProps {
  id: string;
  preview: string;
  fileName: string;
  fileSize: number;
  width: number;
  height: number;
  onRemove: (id: string) => void;
}

export function ImagePreviewCard({
  id,
  preview,
  fileName,
  fileSize,
  width,
  height,
  onRemove,
}: ImagePreviewCardProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="group relative border border-border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-all">
      <div className="aspect-video relative bg-muted">
        <img
          src={preview}
          alt={fileName}
          className="w-full h-full object-cover"
        />

        <Button
          size="icon"
          variant="destructive"
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
          onClick={() => onRemove(id)}
        >
          <XIcon className="w-4 h-4" />
        </Button>
      </div>

      <div className="p-3 space-y-2">
        <div className="flex items-start gap-2">
          <FileIcon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />

          <p className="text-sm font-medium truncate flex-1" title={fileName}>
            {fileName}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {width} × {height}
          </span>
          <span>{formatFileSize(fileSize)}</span>
        </div>
      </div>
    </div>
  );
}
