import { useCallback, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { type MediaItem } from "./data/siteData";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingCallButton from "./components/layout/FloatingCallButton";
import MediaLightbox from "./components/common/MediaLightbox";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function App() {
  const [lightboxItems, setLightboxItems] = useState<MediaItem[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleOpenMedia = useCallback(
    (item: MediaItem, list?: MediaItem[]) => {
      const items = list && list.length > 0 ? list : [item];
      const idx = items.findIndex((x) => x.id === item.id);
      setLightboxItems(items);
      setActiveIndex(idx >= 0 ? idx : 0);
    },
    []
  );

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#FAF7F0]">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home onOpenMedia={handleOpenMedia} />} />
            <Route path="/about" element={<About />} />
            <Route
              path="/services"
              element={<Services onOpenMedia={handleOpenMedia} />}
            />
            <Route
              path="/gallery"
              element={<Gallery onOpenMedia={handleOpenMedia} />}
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <FloatingCallButton />
        <Footer />

        <MediaLightbox
          items={lightboxItems}
          activeIndex={activeIndex}
          onClose={handleClose}
          onNavigate={setActiveIndex}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
