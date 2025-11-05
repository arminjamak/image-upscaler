import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UpscalerLayout } from "@/polymet/layouts/upscaler-layout";
import { UpsaclerPage } from "@/polymet/pages/upscaler-page";
import { AboutPage } from "@/polymet/pages/about-page";
import { HelpPage } from "@/polymet/pages/help-page";
import { PrivacyPage } from "@/polymet/pages/privacy-page";

export default function ImageUpscalerPrototype() {
  const handleLogoClick = () => {
    // Call the reset function from the page
    if ((window as any).__upscalerReset) {
      (window as any).__upscalerReset();
    }
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <UpscalerLayout onLogoClick={handleLogoClick}>
              <UpsaclerPage />
            </UpscalerLayout>
          }
        />

        <Route
          path="/about"
          element={
            <UpscalerLayout onLogoClick={handleLogoClick}>
              <AboutPage />
            </UpscalerLayout>
          }
        />

        <Route
          path="/help"
          element={
            <UpscalerLayout onLogoClick={handleLogoClick}>
              <HelpPage />
            </UpscalerLayout>
          }
        />

        <Route
          path="/privacy"
          element={
            <UpscalerLayout onLogoClick={handleLogoClick}>
              <PrivacyPage />
            </UpscalerLayout>
          }
        />
      </Routes>
    </Router>
  );
}
