import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X, ChevronLeft, ChevronRight, Camera, Plane, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { galleryData } from '../data';
import { SafeImage } from './SafeImage';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = [
    'All',
    'Early Years',
    'Tata Leadership',
    'Global Expansion',
    'Philanthropy',
    'Awards & Recognition',
    'Public Appearances'
  ];

  const getCategoryFallback = (category: string) => {
    switch (category) {
      case 'Early Years':
        return 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800';
      case 'Tata Leadership':
        return 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800';
      case 'Global Expansion':
        return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800';
      case 'Philanthropy':
        return 'https://images.unsplash.com/photo-1469571486010-0b3b272d550a?auto=format&fit=crop&q=80&w=800';
      case 'Awards & Recognition':
        return 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800';
      default:
        return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800';
    }
  };

  const filteredItems = galleryData.filter(
    (item) => activeTab === 'All' || item.category === activeTab
  );

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="gallery" className="py-12 bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: ARCHIVAL BANNER */}
      <div className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden border-b border-gold-500/10 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 15.jpg"
            fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
            alt="Photography slides background"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#1a1a1a]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE VISUAL REGISTER</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            Moments in a <br />
            <span className="font-editorial italic text-gold-400">Monumental Life Journey</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
            Browse through these historic chapters capturing Ratan Tata's childhood, academic exploits, deep bond with JRD Tata, and global leadership hours.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: INTERACTIVE CATEGORY FILTER BAR */}
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`gal-tab-${tab.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => {
                setActiveTab(tab);
                setLightboxIndex(null);
              }}
              className={`px-4.5 py-2 rounded-full font-display text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${activeTab === tab
                  ? 'bg-gold-500 text-navy-950 shadow-md scale-105'
                  : 'bg-[#1a1a1a] text-slate-200 hover:bg-[#340544] border border-gold-500/10'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* SECTION 3: MASONRY GALLERY GRID */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 max-w-6xl mx-auto mb-20">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="break-inside-avoid relative rounded-2xl overflow-hidden border border-gold-500/10 shadow-sm cursor-pointer group bg-[#1a1a1a] hover:border-gold-500/30 transition-all duration-300"
              onClick={() => setLightboxIndex(index)}
            >
              <div className="relative overflow-hidden aspect-[4/3] sm:aspect-auto">
                <SafeImage
                  src={item.imageUrl}
                  fallbackSrc={getCategoryFallback(item.category)}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover object-center hover:-0 transition-all duration-700 brightness-95 scale-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/30 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded font-mono text-[8px] uppercase tracking-wider bg-gold-500 text-navy-950 font-bold">
                    {item.category}
                  </span>
                  {item.date && (
                    <span className="font-mono text-[9px] text-gold-400 font-semibold">{item.date}</span>
                  )}
                </div>
                <h4 className="font-display text-sm font-bold text-white tracking-wide">
                  {item.title}
                </h4>
                <p className="font-sans text-[11px] text-slate-200 line-clamp-2 mt-1 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-[#1a1a1a]/85 text-gold-400 border border-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                <ZoomIn className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 4: DEEP PHOTO HIGHLIGHT FOCUS */}
        <div className="py-16 border-t border-gold-500/10 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/20 max-h-80 shadow-lg">
                <SafeImage
                  src="/images/Image2.jpeg"
                  fallbackSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
                  alt="Ratan Tata and mentor JRD Tata classic"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#1a1a1a]/40 mix-blend-multiply" />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4 text-left">
              <span className="font-mono text-[10px] text-gold-400 uppercase tracking-widest font-bold">HISTORIC SPOTLIGHT</span>
              <h3 className="font-display text-2xl font-light text-white">The Passing of the Baton</h3>
              <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                One of the most emotional segments of our visual vault is the selection of photographs capturing J.R.D. Tata and Ratan Tata together. J.R.D was not just a relative; he was an uncompromising mentor. When J.R.D appointed Ratan in 1991, they walked around the lawns of Bombay House, sharing a sacred bond where social morality was permanently placed above commercial statements.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 5: PRIVATE PASSION INTERVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex gap-2">
              <span className="p-2 w-10 h-10 rounded-lg bg-[#1a1a1a] text-gold-400 border border-gold-500/20 flex items-center justify-center">
                <Camera className="w-5 h-5" />
              </span>
              <span className="p-2 w-10 h-10 rounded-lg bg-[#1a1a1a] text-gold-400 border border-gold-500/20 flex items-center justify-center">
                <Plane className="w-5 h-5" />
              </span>
            </div>
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">BEYOND BOMBAY HOUSE</span>
            <h2 className="font-display text-3xl font-light text-white">
              The Master Pilot <br />
              <span className="font-editorial italic text-gold-400">and Devoted Photographer</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              When he wasn't navigating boardroom disputes, Ratan Tata found structural peace in the clouds. He was a highly accomplished airplane and helicopter pilot, frequently taking command of Tata corporate jets. His design training also drew him to private photography, capturing raw moments of nature, animal rescue efforts, and quiet industrial architectures during his global flights.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-80">
              <SafeImage
                src="/images/image 17.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                alt="Aircraft on landing strip"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                An Aviation Heritage
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: PUBLIC TRIBUTES COLLAGE */}
        <div className="border-t border-gold-500/10 pt-16 mb-20 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs tracking-widest text-gold-400 uppercase font-semibold">OCTOBER 2024</span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-white">National Mourning & Ultimate Grace</h3>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Following his peaceful passing on October 9, 2024, the government of Maharashtra decreed a day of official national mourning. Thousands of ordinary citizens, from factory employees to supreme court judges, stood in line for hours outside the National Center for the Performing Arts in Mumbai to toss roses and say their silent farewells to a titan who proved that decency can operate at scale.
            </p>
          </div>
        </div>

        {/* SECTION 7: THE ROYAL ARCHIVAL EXHIBITION */}
        <div className="border-t border-gold-500/10 pt-16 mb-20 text-left">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold px-4 py-1 bg-[#1a1a1a] rounded-full border border-gold-500/20">PREMIUM EXHIBITION</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
              Cabins of Serenity <br />
              <span className="font-editorial italic text-gold-400">and Design Integrity</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed">
              An intimate look into Ratan Tata’s private quarters, architectural creations, and personal design sketches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl overflow-hidden border border-gold-500/10 hover:border-gold-500/25 bg-[#1a1a1a] hover:scale-[1.015] transition-all p-6 space-y-4 duration-305">
              <div className="h-48 rounded-xl overflow-hidden relative">
                <SafeImage
                  src="/images/image 1.jpg"
                  fallbackSrc="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
                  alt="Colaba retirement residence"
                  className="w-full h-full object-cover object-center hover:-0 transition-all duration-500"
                />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">THE COLABA RESIDENCE</span>
              <h4 className="font-display text-lg font-bold text-white">Three-Tier Coastal Oasis</h4>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                His white retirement villa is styled after minimalist coastal architecture with floor-to-ceiling windows, an infinity pool overlooking the Arabian Sea, and a custom ground shelter for his street rescue pets.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-gold-500/10 hover:border-gold-500/25 bg-[#1a1a1a] hover:scale-[1.015] transition-all p-6 space-y-4 duration-305">
              <div className="h-48 rounded-xl overflow-hidden relative">
                <SafeImage
                  src="/images/image 10.jpeg"
                  fallbackSrc="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                  alt="Architectural drawing desk"
                  className="w-full h-full object-cover object-center hover:-0 transition-all duration-500"
                />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">THE RETREAT SKETCHBOOK</span>
              <h4 className="font-display text-lg font-bold text-white">Architectural Schematics</h4>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                Ratan frequently spent Sunday afternoons sketching plans of future university buildings, cancer hospital layouts, and animal diagnostics setups, guaranteeing structural grace met functional goals.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-gold-500/10 hover:border-gold-500/25 bg-[#1a1a1a] hover:scale-[1.015] transition-all p-6 space-y-4 duration-305">
              <div className="h-48 rounded-xl overflow-hidden relative">
                <SafeImage
                  src="/images/image 18.jpg"
                  fallbackSrc="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800"
                  alt="Classic sports car on road"
                  className="w-full h-full object-cover object-center hover:-0 transition-all duration-500"
                />
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">THE SPORT CAR HOBBY</span>
              <h4 className="font-display text-lg font-bold text-white">Engineering of Speed</h4>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                Known for his exquisite taste in sports mechanics, he spent Sunday mornings driving high-performance cars around empty coastal roads, taking quiet pleasure in mechanical tuning.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 8: CURATED TRIBUTES FROM CONTEMPORARIES */}
        <div className="border-t border-gold-500/10 pt-16 mb-12 text-left">
          <div className="max-w-4xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#1a1a1a] border border-gold-500/15 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-gold-400/5 rounded-full blur-2xl pointer-events-none" />
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold block mb-2">WITHOUT EQUAL</span>
            <h3 className="font-display text-2xl sm:text-3xl font-light text-white leading-tight mb-6">
              Reflections from the <br />
              <span className="font-editorial italic text-gold-400">Pillars of Society</span>
            </h3>

            <div className="space-y-6">
              <div className="border-l-2 border-gold-500/35 pl-4 py-1">
                <p className="font-editorial italic text-slate-200 text-sm md:text-base leading-relaxed">
                  "Ratan Tata was an exceptional human being whose warmth, decency, and uncompromising commitment to standard ethics earned him the love of every segment of Indian society. His life was a lesson in how to combine wealth with wisdom."
                </p>
                <span className="font-mono text-[10px] uppercase text-gold-400 tracking-wider block mt-1.5">— National Leadership Tribute</span>
              </div>

              <div className="border-l-2 border-gold-500/35 pl-4 py-1">
                <p className="font-editorial italic text-slate-200 text-sm md:text-base leading-relaxed">
                  "Whenever Ratan walked inside the office, he didn't head to the executive deck first. He stopped by the reception, greeted the security guards by name, and asked about their families. It was this simple grace that made him eternal."
                </p>
                <span className="font-mono text-[10px] uppercase text-gold-400 tracking-wider block mt-1.5">— Shantanu Naidu, Personal Associate</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox Modal Carousel Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex flex-col justify-center bg-black/95 backdrop-blur-md p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="relative max-w-4xl mx-auto w-full flex flex-col items-center">

              <div className="absolute -top-12 left-0 right-0 flex items-center justify-between text-white px-2">
                <p className="font-display text-xs tracking-wider uppercase text-gold-400 font-semibold">
                  Viewing {lightboxIndex + 1} of {filteredItems.length}
                </p>
                <button
                  id="btn-close-lightbox"
                  onClick={() => setLightboxIndex(null)}
                  type="button"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="relative w-full overflow-hidden max-h-[70vh] flex items-center justify-center rounded-xl bg-[#1a1a1a] border border-gold-500/15">
                <SafeImage
                  src={filteredItems[lightboxIndex].imageUrl}
                  fallbackSrc={getCategoryFallback(filteredItems[lightboxIndex].category)}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-h-[70vh] max-w-full object-contain rounded-lg transition-transform duration-300"
                  onClick={(e) => e.stopPropagation()}
                />

                <button
                  id="btn-prev-lightbox"
                  onClick={handlePrev}
                  className="absolute left-4 p-3 rounded-full bg-[#410852]/80 border border-gold-500/20 text-white hover:text-gold-400 hover:scale-105 transition shadow-lg shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  id="btn-next-lightbox"
                  onClick={handleNext}
                  className="absolute right-4 p-3 rounded-full bg-[#410852]/80 border border-gold-500/20 text-white hover:text-gold-400 hover:scale-105 transition shadow-lg shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div
                className="w-full text-left bg-[#1a1a1a] border border-gold-500/10 rounded-xl p-5 mt-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-widest bg-gold-500 text-navy-950 font-bold">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  {filteredItems[lightboxIndex].date && (
                    <span className="font-mono text-xs text-gold-400 font-semibold">• {filteredItems[lightboxIndex].date}</span>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
