import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";
import {
  SparklesIcon,
  MoonIcon,
  SunIcon,
  ZapIcon,
  CheckIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";

interface UpsaclerLayoutProps {
  children: ReactNode;
  onLogoClick?: () => void;
}

const pricingPlans = [
  {
    generations: 10,
    price: 5,
    pricePerGeneration: 0.5,
    popular: false,
  },
  {
    generations: 20,
    price: 8,
    pricePerGeneration: 0.4,
    popular: true,
  },
  {
    generations: 30,
    price: 11,
    pricePerGeneration: 0.37,
    popular: false,
  },
];

export function UpscalerLayout({ children, onLogoClick }: UpsaclerLayoutProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [generationsLeft, setGenerationsLeft] = useState(3);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const handleUpgrade = (generations: number, price: number) => {
    console.log(`Upgrading: ${generations} generations for ${price}`);
    setIsUpgradeOpen(false);
    // Handle upgrade logic here
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={onLogoClick}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="p-2 bg-primary rounded-lg">
                <SparklesIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-left">
                <h1 className="text-xl font-bold">ImageUpscaler</h1>
                <p className="text-xs text-muted-foreground">
                  AI-Powered Image Enhancement
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                {generationsLeft} free generations left
              </span>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
              >
                {theme === "light" ? (
                  <MoonIcon className="h-5 w-5" />
                ) : (
                  <SunIcon className="h-5 w-5" />
                )}
              </Button>

              <Dialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <ZapIcon className="h-4 w-4" />
                    Upgrade
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">
                      Upgrade Your Plan
                    </DialogTitle>
                    <DialogDescription className="text-center">
                      Choose the perfect package for your image upscaling needs
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    {pricingPlans.map((plan) => (
                      <Card
                        key={plan.generations}
                        className={`relative p-6 flex flex-col items-center text-center transition-all hover:shadow-lg ${
                          plan.popular
                            ? "border-primary border-2 shadow-md"
                            : "border-border"
                        }`}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                            Most Popular
                          </div>
                        )}
                        <h3 className="text-6xl font-bold mb-2 mt-4">
                          {plan.generations}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Generations
                        </p>
                        <div className="mb-6">
                          <span className="text-4xl font-bold">
                            ${plan.price}
                          </span>
                        </div>
                        <div className="space-y-3 mb-6 w-full">
                          <div className="flex items-center gap-2 text-sm">
                            <CheckIcon className="h-4 w-4 text-primary flex-shrink-0" />

                            <span>
                              ${plan.pricePerGeneration.toFixed(2)} per
                              generation
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckIcon className="h-4 w-4 text-primary flex-shrink-0" />

                            <span>4K, 8K & 16K upscaling</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckIcon className="h-4 w-4 text-primary flex-shrink-0" />

                            <span>Priority processing</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <CheckIcon className="h-4 w-4 text-primary flex-shrink-0" />

                            <span>No watermarks</span>
                          </div>
                        </div>
                        <Button
                          onClick={() =>
                            handleUpgrade(plan.generations, plan.price)
                          }
                          className="w-full"
                          variant={plan.popular ? "default" : "outline"}
                        >
                          Select Plan
                        </Button>
                      </Card>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-16 flex-1">
        {children}
      </main>

      <footer className="border-t border-border mt-auto py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2024 ImageUpscaler. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link
                to="/about"
                className="hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                to="/help"
                className="hover:text-foreground transition-colors"
              >
                Help
              </Link>
              <Link
                to="/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
