import { Progress } from "@/components/ui/progress";
import { CheckCircle2Icon, LoaderIcon, AlertCircleIcon } from "lucide-react";

interface UpscaleProgressProps {
  fileName: string;
  progress: number;
  status: "pending" | "processing" | "completed" | "error";
  targetResolution: string;
}

export function UpscaleProgress({
  fileName,
  progress,
  status,
  targetResolution,
}: UpscaleProgressProps) {
  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return <CheckCircle2Icon className="w-5 h-5 text-green-500" />;

      case "error":
        return <AlertCircleIcon className="w-5 h-5 text-destructive" />;

      case "processing":
        return <LoaderIcon className="w-5 h-5 text-primary animate-spin" />;

      default:
        return <div className="w-5 h-5 rounded-full border-2 border-muted" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "completed":
        return "Completed";
      case "error":
        return "Failed";
      case "processing":
        return "Processing...";
      default:
        return "Pending";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "completed":
        return "text-green-500";
      case "error":
        return "text-destructive";
      case "processing":
        return "text-primary";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="p-4 border border-border rounded-lg bg-card space-y-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {getStatusIcon()}
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate" title={fileName}>
              {fileName}
            </p>
            <p className="text-sm text-muted-foreground">
              Upscaling to {targetResolution}
            </p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </p>
          <p className="text-xs text-muted-foreground">
            {Math.round(progress)}%
          </p>
        </div>
      </div>

      <Progress value={progress} className="h-2" />
    </div>
  );
}
