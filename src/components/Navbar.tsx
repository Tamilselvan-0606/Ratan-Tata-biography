import React, { useState, useEffect } from 'react';
import { Menu, X, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentSection: string;
  onSectionChange: (sectionId: string) => void;
}

export default function Navbar({ currentSection, onSectionChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'biography', label: 'Biography' },
    { id: 'career', label: 'Career' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'quotes', label: 'Quotes' },
    { id: 'legacy', label: 'Legacy & Impact' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (id: string) => {
    onSectionChange(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-navy-500 transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 left-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 dark:bg-navy-950/85 backdrop-blur-md shadow-lg border-b border-navy-100/10 dark:border-navy-900/40 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => handleClick('home')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-navy-900 dark:bg-navy-900 border border-gold-400 group-hover:border-gold-300 transition-all shadow-md overflow-hidden">
                <span className="font-editorial text-lg font-bold text-gold-400 group-hover:scale-105 transition-transform">T</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent pointer-events-none" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold tracking-wider text-navy-950 dark:text-white uppercase transition-colors">
                  Ratan Tata
                </span>
                <span className="font-sans text-[10px] text-gold-500 tracking-widest font-medium uppercase">
                  Tribute Biography
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleClick(item.id)}
                    className={`relative px-4 py-2 rounded-full font-display text-xs font-medium tracking-wide uppercase transition-all duration-300 ${
                      isActive
                        ? 'text-gold-500 dark:text-gold-400 bg-navy-100/45 dark:bg-navy-900/65 border border-gold-500/20 shadow-sm'
                        : 'text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:bg-navy-50/50 dark:hover:bg-navy-900/30'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-gold-500 dark:bg-gold-400"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Buttons: Mobile Menu Trigger */}
            <div className="flex items-center gap-3">
              {/* Hamburger Mobile Menu Toggle */}
              <button
                id="btn-mobile-menu"
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="p-2.5 rounded-full border border-navy-200/50 dark:border-navy-800 bg-navy-50/50 dark:bg-navy-900/50 text-navy-700 dark:text-navy-300 md:hidden hover:text-gold-500 transition-all shadow-sm"
              >
                {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] left-0 z-30 w-full bg-white dark:bg-navy-950 border-b border-navy-100 dark:border-navy-900 shadow-2xl md:hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = currentSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => handleClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-display text-xs font-semibold tracking-wider uppercase transition-all ${
                      isActive
                        ? 'text-gold-500 dark:text-gold-400 bg-navy-50 dark:bg-navy-900/80 border-l-4 border-gold-500'
                        : 'text-navy-750 dark:text-navy-350 hover:bg-navy-50 dark:hover:bg-navy-900/30'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
