import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Header from './components/Header';
import NavMenu from './components/NavMenu';
import Home from './pages/Home';
import ArtiqProject from './pages/ArtiqProject';
import DistritoProject from './pages/DistritoProject';

// Keeps anchor-based navigation (#hero, #work, etc.) working across route changes:
// scrolls to the hash target after the route has rendered, and to the top
// of the page when there's no hash.
function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      // Wait a tick so the new route has mounted before we look for the element.
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'instant' in window ? 'instant' : 'auto' });
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto';
  }, [loading]);

  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Universal site chrome: stays mounted across every route */}
      <Header isNavOpen={isNavOpen} setIsNavOpen={setIsNavOpen} />
      <NavMenu isOpen={isNavOpen} setIsOpen={setIsNavOpen} />
      <ScrollManager />

      <main className="lg:pl-72 pt-16 lg:pt-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos/artiq" element={<ArtiqProject />} />
          <Route path="/proyectos/distrito" element={<DistritoProject />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
