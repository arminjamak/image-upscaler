import { Button } from "@/components/ui/button";
import { ExternalLinkIcon } from "lucide-react";

export function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left side - Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative w-fit">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />

            <img
              src="https://assets.polymet.ai/human-ivory-895033"
              alt="Armin Jamak"
              className="relative rounded-2xl shadow-2xl w-80 h-80 object-cover"
            />
          </div>
        </div>

        {/* Right side - Text content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">
              About ImageUpscaler
            </h1>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Hi, I'm{" "}
              <span className="text-foreground font-semibold">Armin</span>, and
              I wanted to create an easy-to-use image upscaler for all the
              low-resolution assets out there.
            </p>

            <p>
              Whether you're working with old photos, graphics, or any visual
              content that needs a quality boost, ImageUpscaler makes it simple
              to enhance your images to stunning 4K, 8K, or even 16K resolution.
            </p>

            <p>
              This tool was built with simplicity and power in mind—no
              complicated settings, just drag, drop, and upscale. All processing
              happens locally on your machine, ensuring your privacy and
              security.
            </p>
          </div>

          <div className="pt-4">
            <Button
              size="lg"
              className="gap-2"
              onClick={() =>
                window.open("https://www.arminjamak.com", "_blank")
              }
            >
              Visit My Portfolio
              <ExternalLinkIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
