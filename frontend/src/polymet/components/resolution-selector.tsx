import { ResolutionOption } from "@/polymet/data/upscale-data";
import { MonitorIcon, ClockIcon, ZapIcon } from "lucide-react";

interface ResolutionSelectorProps {
  options: ResolutionOption[];
  selected: ResolutionOption | null;
  onSelect: (option: ResolutionOption) => void;
}

export function ResolutionSelector({
  options,
  selected,
  onSelect,
}: ResolutionSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-1">Select Target Resolution</h3>
        <p className="text-sm text-muted-foreground">
          Choose the quality level for your upscaled images
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((option) => {
          const isSelected = selected?.id === option.id;

          return (
            <button
              key={option.id}
              onClick={() => onSelect(option)}
              className={`
                relative p-6 rounded-xl border-2 text-left transition-all
                ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-lg scale-[1.02]"
                    : "border-border bg-card hover:border-primary/50 hover:shadow-md"
                }
              `}
            >
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <ZapIcon className="w-4 h-4 text-primary-foreground" />
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${isSelected ? "bg-primary/10" : "bg-muted"}`}
                  >
                    <MonitorIcon
                      className={`w-5 h-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-base">{option.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {option.width} × {option.height}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  {option.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ClockIcon className="w-3.5 h-3.5" />

                  <span>{option.estimatedTime}</span>
                  <span className="ml-auto font-medium">
                    {option.multiplier}x quality
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
