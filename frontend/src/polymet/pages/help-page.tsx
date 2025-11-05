import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircleIcon } from "lucide-react";

const faqs = [
  {
    question: "Where is my data stored?",
    answer:
      "Your data is not stored anywhere! All image processing happens locally on your machine. Your images never leave your device, ensuring complete privacy and security.",
  },
  {
    question: "Are my images uploaded to a server?",
    answer:
      "No, absolutely not. ImageUpscaler runs entirely in your browser using local processing. No images are ever uploaded to any server or cloud service. Everything stays on your device.",
  },
  {
    question: "How does the upscaling work?",
    answer:
      "ImageUpscaler uses advanced AI algorithms that run directly in your browser to enhance image resolution. The process analyzes your image and intelligently adds detail to increase the resolution to 4K, 8K, or 16K quality.",
  },
  {
    question: "What image formats are supported?",
    answer:
      "We support the most common image formats including JPG, PNG, and WebP. Maximum file size is 50MB per image to ensure optimal performance.",
  },
  {
    question: "How long does upscaling take?",
    answer:
      "Processing time depends on your device's capabilities and the target resolution. Generally, 4K upscaling takes 30-60 seconds, 8K takes 1-2 minutes, and 16K takes 2-4 minutes per image.",
  },
  {
    question: "Can I upscale multiple images at once?",
    answer:
      "Yes! You can upload and process multiple images in a single batch. Each image will be processed sequentially, and you can download them individually or all together as a ZIP file.",
  },
  {
    question: "What happens to my free generations?",
    answer:
      "Free users get 3 generations to try the service. Each image upscaled counts as one generation. Once you've used your free generations, you can upgrade to one of our affordable packages for more.",
  },
  {
    question: "Is there a quality difference between resolution options?",
    answer:
      "Higher resolutions (8K, 16K) provide more detail and are better for large prints or professional use. 4K is perfect for most digital uses and social media. Choose based on your specific needs and intended use.",
  },
  {
    question: "Can I cancel the upscaling process?",
    answer:
      "Yes, you can refresh the page or click the logo to start over at any time. Since everything runs locally, stopping the process won't affect any data or charges.",
  },
  {
    question: "Do I need an internet connection?",
    answer:
      "After the initial page load, you can use ImageUpscaler offline. However, we recommend staying connected for the best experience and to access any updates or improvements.",
  },
];

export function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-full">
            <HelpCircleIcon className="w-12 h-12 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold">Help & FAQ</h1>
        <p className="text-lg text-muted-foreground">
          Find answers to frequently asked questions about ImageUpscaler
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="bg-card border border-border rounded-lg p-6">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Additional Help */}
      <div className="bg-muted/50 border border-border rounded-lg p-6 text-center space-y-3">
        <h3 className="text-xl font-semibold">Still have questions?</h3>
        <p className="text-muted-foreground">
          If you couldn't find the answer you're looking for, feel free to reach
          out through the support channels in the footer.
        </p>
      </div>
    </div>
  );
}
