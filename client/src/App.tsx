import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { OccasionsPage } from "./pages/OccasionsPage";
import { TryOnStudioPage } from "./pages/TryOnStudioPage";

function NotFoundPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-xs font-medium tracking-[0.18em] text-[#82907f]">404</p>
      <h1 className="mt-3 font-serif text-4xl">We couldn’t find that page.</h1>
      <Link className="mt-6 inline-block text-sm text-[#496c50] underline" to="/">
        Return home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-clothloop-ivory text-clothloop-ink">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/occasions" element={<OccasionsPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/studio" element={<TryOnStudioPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
