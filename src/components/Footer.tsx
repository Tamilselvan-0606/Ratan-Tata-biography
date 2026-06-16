import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart } from 'lucide-react';

interface FooterProps {
  onSectionClick: (id: string) => void;
}

export default function Footer({ onSectionClick }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScrollPosition = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', checkScrollPosition);
    return () => window.removeEventListener('scroll', checkScrollPosition);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onSectionClick('home');
  };

  const currentYear = new Date().getFullYear();

  const exploreLinks = [
    { id: 'biography', label: 'Biography' },
    { id: 'career', label: 'Career' },
    { id: 'gallery', label: 'Gallery' },
  ];

  const valueLinks = [
    { id: 'quotes', label: 'Quotes' },
    { id: 'legacy', label: 'Legacy' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white border-t border-gold-500/15 py-16 relative overflow-hidden">

      {/* Scroll to Top floating widget */}
      {showScrollTop && (
        <button
          id="btn-scroll-top"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gold-500 hover:bg-gold-450 text-navy-950 hover:scale-110 shadow-lg hover:shadow-gold-500/20 transition-all cursor-pointer animate-pulse border border-gold-500/10"
          title="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gold-500/10 pb-12 mb-12 items-start text-left">

          {/* Logo Brand Segment */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#410852] border border-gold-400">
                <span className="font-editorial text-lg font-bold text-gold-400">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold tracking-wider text-white uppercase">
                  Ratan Tata
                </span>
                <span className="font-sans text-[10px] text-gold-400 tracking-widest font-medium uppercase">
                  Tribute Biography
                </span>
              </div>
            </div>
            <p className="font-sans text-xs text-slate-300 max-w-sm leading-relaxed">
              Celebrating the eternal contributions of Ratan Naval Tata, whose balance of state-spanning industrial triumphs and compassionate public service redefined modern corporate ethics.
            </p>
          </div>

          {/* Quick Links Column A */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-mono text-[10px] text-gold-400 uppercase tracking-widest font-bold">Explore Life</h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onSectionClick(link.id)}
                    className="font-display text-xs text-slate-300 hover:text-gold-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column B */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="font-mono text-[10px] text-gold-500 uppercase tracking-widest font-bold">Contributions</h4>
            <ul className="space-y-2">
              {valueLinks.map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onSectionClick(link.id)}
                    className="font-display text-xs text-slate-300 hover:text-gold-400 transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Copy tribute credentials row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-slate-400">
          <div className="space-y-1">
            <p className="font-sans text-xs text-slate-300">
              &copy; {currentYear} Ratan Tata Tribute Website.
            </p>
            <p className="font-sans text-[10px] text-slate-350">
              Designed with deep respect, admiration, and gratitude for industrial excellence.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 font-sans text-[10px] text-slate-350">
            <span>Made lovingly in India</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>by Tamilselvan</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
