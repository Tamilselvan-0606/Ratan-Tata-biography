import React, { useState } from 'react';
import { Quote as QuoteIcon, Clipboard, Check, Share2, ChevronLeft, ChevronRight, Twitter, Heart, Sparkles, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { quotesData } from '../data';
import { SafeImage } from './SafeImage';

export default function Quotes() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);

  // Quote customizer interactive states
  const [customQuoteText, setCustomQuoteText] = useState(quotesData[0].text);
  const [customTheme, setCustomTheme] = useState('midnight'); // midnight, copper, steel, amber
  const [customAuthor, setCustomAuthor] = useState('Ratan Tata');

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? quotesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === quotesData.length - 1 ? 0 : prev + 1));
  };

  const copyQuoteToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(`"${text}" — Ratan Tata`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const triggerSocialShare = (id: string, text: string) => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${text}" — Ratan Tata tribute`)}`;
    window.open(twitterUrl, '_blank');
    setSharedId(id);
    setTimeout(() => setSharedId(null), 3000);
  };

  return (
    <section id="quotes" className="py-12 bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: WISDOM BANNER */}
      <div className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden border-b border-gold-500/10 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 11.png"
            fallbackSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
            alt="Classic books and papers"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#1a1a1a]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE VOICE OF DECORUM</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            Words of <br />
            <span className="font-editorial italic text-gold-400">Uncompromising Ethics</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
            Explore the foundational declarations and quotes directly cited from Ratan Tata, demonstrating his thoughts on resilience, collaborative growth, and national service.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: INTERACTIVE CAROUSEL SWITCHER */}
        <div className="relative max-w-4xl mx-auto mb-20">
          <div className="relative overflow-hidden min-h-[300px] flex items-center justify-center p-8 sm:p-12 rounded-3xl bg-[#1a1a1a] border border-gold-500/15 shadow-xl text-center">

            <div className="absolute top-8 left-8 text-gold-500/5">
              <QuoteIcon className="w-24 h-24 rotate-180" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -25 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 relative z-10 w-full animate-fadeIn"
              >
                <span className="font-editorial text-2xl sm:text-3xl md:text-4xl font-semibold italic text-gold-100 leading-normal block max-w-2xl mx-auto">
                  “{quotesData[currentIndex].text}”
                </span>

                <div className="space-y-1">
                  <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                    — Ratan Naval Tata
                  </h4>
                  <p className="font-sans text-[11px] text-slate-350 max-w-xl mx-auto leading-relaxed">
                    Theme: {quotesData[currentIndex].context} {quotesData[currentIndex].year && `(${quotesData[currentIndex].year})`}
                  </p>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                  <button
                    id={`btn-copy-quote-${quotesData[currentIndex].id}`}
                    onClick={() => copyQuoteToClipboard(quotesData[currentIndex].id, quotesData[currentIndex].text)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/15 bg-[#410852] hover:bg-gold-500 hover:text-navy-950 text-slate-200 transition-all font-display text-xs font-semibold cursor-pointer"
                  >
                    {copiedId === quotesData[currentIndex].id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-450" />
                        <span className="text-emerald-450 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Clipboard className="w-3.5 h-3.5 text-gold-500" />
                        <span>Copy Quote</span>
                      </>
                    )}
                  </button>

                  <button
                    id={`btn-share-quote-${quotesData[currentIndex].id}`}
                    onClick={() => triggerSocialShare(quotesData[currentIndex].id, quotesData[currentIndex].text)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/15 bg-[#410852] hover:bg-gold-500 hover:text-navy-950 text-slate-200 transition-all font-display text-xs font-semibold cursor-pointer"
                  >
                    <Twitter className="w-3.5 h-3.5 text-sky-400" />
                    <span>Post/Tweet</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-20">
              <button
                id="btn-quote-prev"
                onClick={handlePrev}
                className="p-2 rounded-full bg-[#410852]/80 hover:bg-gold-500 hover:text-[#410852] border border-gold-500/20 text-gold-400 transition-all cursor-pointer"
                title="Previous Quote"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-20">
              <button
                id="btn-quote-next"
                onClick={handleNext}
                className="p-2 rounded-full bg-[#410852]/80 hover:bg-gold-500 hover:text-[#410852] border border-gold-500/20 text-gold-400 transition-all cursor-pointer"
                title="Next Quote"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          <div className="flex justify-center gap-2.5 mt-8">
            {quotesData.map((_, idx) => (
              <button
                key={idx}
                id={`btn-quote-dot-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'w-8 bg-gold-500' : 'w-2 bg-[#1a1a1a]'
                  }`}
                title={`Go to quote ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* SECTION 3: RESILIENCE CREED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">CHAPTER I: SKETCHING CRITICISM</span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              "Take the Stones..." <br />
              <span className="font-editorial italic text-gold-400">Transforming Blows into Monuments</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              When Ratan Tata succeeded to JRD Tata in 1991, he suffered vicious opposition from independent company managers (called satraps) who resented centralization and standard retirement ages. The financial press directly predicted complete institutional collapse. Instead of fighting loudly, Ratan stayed silent, worked diligently, and focused on global acquisitions, proving his famous axiom of taking stones thrown at him and constructing stable historical monuments.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/10 text-left">
              <QuoteIcon className="w-8 h-8 text-gold-500 mb-4" />
              <p className="font-editorial text-lg italic text-gold-100 leading-relaxed font-semibold animate-fadeIn">
                "I became Chairman at a period of massive national economic liberalization. The transition of Tata Sons from a loose collective of entities to an aligned global machinery required heavy, quiet resilience."
              </p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-slate-300 mt-4">— Ratan Tata, NCPA address</p>
            </div>
          </div>
        </div>

        {/* SECTION 4: HUMILITY & COLLABORATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-80 shadow-md">
              <SafeImage
                src="/images/Image2.jpeg"
                fallbackSrc="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800"
                alt="Collaborative corporate meeting"
                className="w-full h-full object-cover object-center brightness-95"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">CHAPTER II: TRUST SPANNING DECENTURIES</span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              "Walk Together, Walk Far" <br />
              <span className="font-editorial italic text-gold-400">Collaboration Over Speed</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
              One of modern corporate management's most cited phrases, "Walk together, walk far," encapsulates the soul of Ratan Tata's economic model. In his boardrooms, he stressed that a business that leaves behind its factory floor workers or local communities is structurally unstable. Profits must be distributed, environmental damage must be mitigated, and clean energy grids must be built so everyone progresses as one.
            </p>
          </div>
        </div>

        {/* SECTION 5: LECTURES TO THE YOUTH */}
        <div className="py-16 border-t border-gold-500/10 mb-20 text-center">
          <div className="max-w-2xl mx-auto space-y-4 mb-12">
            <span className="font-mono text-xs tracking-widest text-gold-400 uppercase font-bold">MESSAGE TO GRADUATES</span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-white">The ECG Analogy</h3>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              "Ups and downs in life are very important. A straight line, even on an ECG, means we are not alive." Ratan routinely drove down this wisdom during his campus keynotes, highlighting that struggles should never be feared, but accepted as the truest testament of life and creativity.
            </p>
          </div>
        </div>

        {/* SECTION 5.1: UNCOMPROMISING LEGACY FOR THE LONG HAUL */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
                The Harvard Ethos
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
                Beyond the Corporate <br />
                <span className="font-editorial italic text-gold-400">Quarterly Balance Sheet</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                During an iconic interview at Harvard, Ratan Tata lamented about the modern corporate obsession with three-month balance sheets. He argued that if a conglomerate is only measuring its health by quarterly performance, it loses the capability to invest in deep research, human welfare, and planetary infrastructure that takes decades to mature.
              </p>
              <div className="border-l-4 border-gold-500 bg-[#1a1a1a] p-5 rounded-r-xl">
                <p className="font-sans text-sm italic text-slate-300">
                  "I would like to be remembered as a person who made a difference—not anything more, not anything less. Just someone who was able to treat everyone with equal decency."
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-80">
                <SafeImage
                  src="/images/image 10.jpeg"
                  fallbackSrc="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800"
                  alt="Harvard university bricks and crest"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#1a1a1a]/80" />
                <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                  The Harvard Vision Legacy
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5.2: THE CODES OF COMPASSION — ANIMAL WELFARE */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:flex-row-reverse">
            <div className="lg:col-span-7 lg:order-2 space-y-6 text-left">
              <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
                Voice for the Voiceless
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
                Empathy Beyond <br />
                <span className="font-editorial italic text-gold-400">Our Own Species</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                Ratan Tata's compassion was not restricted to human suffering. His lifelong devotion to animal welfare was legendary. At Bombay House, the group's corporate headquarters, he issued a strict executive decree that stray dogs must never be turned away from the lobby, providing them with clean shelter, food, and active veterinary check-ups.
              </p>
              <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                <span className="font-mono text-[9px] text-[#ffcc33] font-bold uppercase tracking-widest block mb-1">A DECREE OF HOPE</span>
                <p className="font-editorial italic text-slate-300 text-sm md:text-base">
                  "There is a silent support that dogs offer us. They don't seek status, wealth, or power. They seek only connection. If we cannot reciprocate that simple trust, we fail as a progressive civilization."
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-80">
                <SafeImage
                  src="/images/image8.webp"
                  fallbackSrc="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800"
                  alt="A majestic loyal dog looking ahead"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/85 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                  Bombay House Guardian companions
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: QUOTE CARD CUSTOMIZER */}
        <div className="border-t border-gold-500/10 pt-16 mb-12">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold bg-[#1a1a1a] px-4 py-1.5 rounded-full border border-gold-500/15">INTERACTIVE TRIBUTE STUDIO</span>
            <h3 className="font-display text-3xl font-light text-white">
              Scribe Your Custom Tribute Card
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-200">
              Customize typography borders and backdrops using Ratan's real quotes to export a custom wallpaper view.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto bg-[#1a1a1a] p-6 sm:p-8 rounded-3xl border border-gold-500/15">

            {/* Customiser Controls panel */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider border-b border-gold-500/10 pb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-500" />
                Theme Controls
              </h4>

              {/* Selector for pre-made quotes */}
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-slate-350 uppercase tracking-wider font-bold">Select Wisdom Quote</label>
                <select
                  className="w-full text-xs p-3 rounded-lg border border-gold-500/20 bg-[#410852] text-white focus:outline-none focus:border-gold-500"
                  onChange={(e) => setCustomQuoteText(e.target.value)}
                >
                  {quotesData.map((q) => (
                    <option key={q.id} value={q.text} className="bg-[#1a1a1a]">
                      {q.text.substring(0, 48)}...
                    </option>
                  ))}
                </select>
              </div>

              {/* Input for custom text */}
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-slate-350 uppercase tracking-wider font-bold">Custom Text / Amendment</label>
                <textarea
                  rows={3}
                  className="w-full text-xs p-3 rounded-lg border border-gold-500/20 bg-[#410852] text-white focus:outline-none focus:border-gold-500"
                  value={customQuoteText}
                  onChange={(e) => setCustomQuoteText(e.target.value)}
                />
              </div>

              {/* Theme selectors */}
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-slate-350 uppercase tracking-wider block font-bold">Wallpaper Backdrop</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'midnight', label: 'Navy Glow', color: 'bg-navy-950' },
                    { id: 'copper', label: 'Rich Gold', color: 'bg-gradient-to-tr from-gold-950 to-navy-950' },
                    { id: 'steel', label: 'Dark Charcoal', color: 'bg-zinc-900' },
                    { id: 'amber', label: 'Warm Glow', color: 'bg-[#410852]' }
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setCustomTheme(theme.id)}
                      className={`text-[9px] font-mono px-3 py-1.5 rounded-md border text-white transition-all cursor-pointer ${theme.color} ${customTheme === theme.id ? 'border-gold-500 scale-102 ring-1 ring-gold-400' : 'border-[#3d0b4d]'
                        }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Live Preview of Card */}
            <div className="lg:col-span-8 flex flex-col items-center">
              <div
                id="custom-quote-card"
                className={`w-full max-w-md aspect-[4/3] rounded-2xl relative p-8 flex flex-col justify-between text-left overflow-hidden border border-gold-400/20 shadow-2xl transition-all duration-500 ${customTheme === 'midnight' ? 'bg-[#0f051c]' : ''
                  } ${customTheme === 'copper' ? 'bg-gradient-to-tr from-[#1b1008] via-[#1a1a1a] to-[#2c1a0c]' : ''
                  } ${customTheme === 'steel' ? 'bg-[#121214]' : ''
                  } ${customTheme === 'amber' ? 'bg-gradient-to-tr from-[#251b0a] via-[#410852] to-navy-950' : ''
                  }`}
              >
                {/* Thin gold framing line */}
                <div className="absolute inset-5 border border-gold-400/10 pointer-events-none rounded-xl" />

                {/* Subtle soft glowing orb */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10">
                  <QuoteIcon className="w-8 h-8 text-gold-500/20 rotate-180 mb-3" />
                  <p className="font-editorial text-sm sm:text-base md:text-lg italic text-[#edd9b7] leading-relaxed font-light">
                    “{customQuoteText}”
                  </p>
                </div>

                <div className="relative z-10 border-t border-white/5 pt-3">
                  <h5 className="font-display text-xs text-white uppercase tracking-widest font-black">— BY {customAuthor.toUpperCase()}</h5>
                  <p className="font-sans text-[8px] text-slate-300 uppercase tracking-[0.2em] mt-1">Honorable Chairman • Tribute Wall</p>
                </div>
              </div>

              {/* Extra Helper message with no mock downloads */}
              <div className="mt-4 text-center max-w-xs space-y-2">
                <p className="font-sans text-[10px] text-slate-350">
                  Feel free to snapshot or share this custom quotation render visually with colleagues.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
