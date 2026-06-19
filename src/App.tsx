import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";

// Components & Pages
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// ScrollToTop utility on route change as requested
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash (e.g., #collections), scroll to it, otherwise scroll to top
    if (hash) {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <div className="relative min-h-screen bg-cream font-sans antialiased text-charcoal">
        {/* Scroll Restorer */}
        <ScrollToTop />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Secondary Canvas Layout Wrapper */}
        <main className="min-h-screen">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Fallback routing to home pages */}
              <Route path="*" element={<Home />} />
            </Routes>
          </AnimatePresence>
        </main>

        {/* Global Showroom Footer */}
        <Footer />
      </div>
    </HashRouter>
  );
}
