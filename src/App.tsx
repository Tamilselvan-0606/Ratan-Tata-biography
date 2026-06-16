import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Biography from './components/Biography';
import Career from './components/Career';
import Gallery from './components/Gallery';
import Quotes from './components/Quotes';
import Legacy from './components/Legacy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import SEO from './components/SEO';
import { personalityData } from './data';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Synced Theme state management
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
  }, []);

  // Scroll to top when page changes (Multipage standard behavior)
  const handlePageNavigate = (id: string) => {
    setCurrentPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'home':
        return <Hero onNavigate={handlePageNavigate} />;
      case 'biography':
        return <Biography />;
      case 'career':
        return <Career />;
      case 'gallery':
        return <Gallery />;
      case 'quotes':
        return <Quotes />;
      case 'legacy':
        return <Legacy />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero onNavigate={handlePageNavigate} />;
    }
  };

  const currentSectionSeo = personalityData.sections[currentPage as keyof typeof personalityData.sections] || {};

  return (
    <div className="bg-[#410852] text-[#FDF7FF] transition-colors duration-300 min-h-screen font-sans flex flex-col justify-between">
      <SEO 
        {...personalityData} 
        {...currentSectionSeo}
      />

      {/* Sticky Top Navbar Controls */}
      <Navbar
        currentSection={currentPage}
        onSectionChange={handlePageNavigate}
      />

      {/* Main Pages Section Stack - Multi-page router with page transitions */}
      <main className="flex-grow pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Directory */}
      <Footer onSectionClick={handlePageNavigate} />
    </div>
  );
}
