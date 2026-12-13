import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LegacyRedirect from "@/components/Layout/LegacyRedirect";
import { LEGACY_SECTIONS } from "@/config/cardFirstSite";
import Navigation from "@/components/Layout/Navigation";
import ScrollToTop from "@/components/Layout/ScrollToTop";
import LangLayout from "@/components/Layout/LangLayout";
import Home from "./pages/Home";
import DigitalCards from "./pages/DigitalCards";
import IsabellaDock from "@/components/Isabella/IsabellaDock";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Welcome from "./pages/Welcome";
import WelcomeQR from "./pages/WelcomeQR";

import NotFound from "./pages/NotFound";
import CookieConsentBanner from "@/components/UI/CookieConsentBanner";
// Note: removed secondary IsabellaConcierge. All Isabella interactions
// route to the single animated/voice-enabled Isabella on Home.

const queryClient = new QueryClient();

const LANG_PREFIXES = ['fr', 'es', 'de', 'pt', 'ca'] as const;

const SiteRoutes = () => (
  <>
    <Route index element={<Home />} />
    <Route path="digital-cards" element={<DigitalCards />} />
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
    {/* Retired sections: every old address lands on the homepage in the visitor's language. */}
    {LEGACY_SECTIONS.map((section) => <Route key={section} path={`${section}/*`} element={<LegacyRedirect />} />)}
    <Route path="*" element={<NotFound />} />
  </>
);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Standalone card pages — no Ovela chrome, reached only via QR */}
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/welcome/qr" element={<WelcomeQR />} />

            {/* Main Ovela site */}
            <Route
              path="/*"
              element={
                <div className="min-h-screen flex flex-col">
                  <Navigation />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/">{SiteRoutes()}</Route>
                      {LANG_PREFIXES.map((lang) => (
                        <Route key={lang} path={`/${lang}`} element={<LangLayout />}>
                          {SiteRoutes()}
                        </Route>
                      ))}
                    </Routes>
                  </main>
                  <IsabellaDock />
                  <CookieConsentBanner />
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
