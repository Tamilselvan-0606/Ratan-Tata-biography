import React from 'react';
import { Award, ArrowDown, ArrowUpRight, Compass, Users, HeartPulse, Building2, ShieldCheck, Plane, Calendar, PenTool } from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const stats = [
    {
      title: "Chairman of Tata Group",
      value: "1991–2012",
      description: "Steered the conglomerate through crucial post-liberalization years.",
      icon: <Compass className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Global Footprint Revenue",
      value: "40x Growth",
      description: "Acquired global giants Tetley, Corus, and Jaguar Land Rover.",
      icon: <ArrowUpRight className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Prestigious Honours",
      value: "Padma Vibhushan",
      description: "Recipient of Padma Bhushan (2000) & Padma Vibhushan (2008).",
      icon: <Award className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Deep Social Care",
      value: "66% to Philanthropy",
      description: "Profits diverted directly to water, cancer hospital and rural grids.",
      icon: <Users className="w-5 h-5 text-gold-500" />
    }
  ];

  const corePillars = [
    {
      title: "Strategic Industrialist",
      role: "Global Conglomerate Architect",
      text: "Consolidated a sprawling assembly of independent satraps into a single unified global brand operating across six continents.",
      bg: "/images/image 13.jpg",
      icon: <Building2 className="w-6 h-6 text-gold-400" />
    },
    {
      title: "Ethical Philanthropist",
      role: "Tata Trusts Administrator",
      text: "Directed the majority ownership of Tata Sons to invest in rural clean liquid assets, oncology diagnostics, and fellowship funds.",
      bg: "/images/image 14.jpg",
      icon: <HeartPulse className="w-6 h-6 text-gold-400" />
    },
    {
      title: "Animal Companion",
      role: "Innocent Life Guardian",
      text: "Designed Bombay House to welcome strays, setting up Asia's premier high-tech diagnostic veterinary clinics in Mumbai.",
      bg: "/images/image8.webp",
      icon: <ShieldCheck className="w-6 h-6 text-gold-400" />
    }
  ];

  return (
    <div className="bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: HERO DISPLAY SCENE */}
      <section
        id="home"
        className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-[#410852] border-b border-gold-500/10"
      >
        {/* Background Decorative Rings/Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20 flex flex-col grow justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Main Copy Area */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-7 flex flex-col justify-center text-left space-y-6"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  initial={{ opacity: 0, letterSpacing: "0.1em" }}
                  animate={{ opacity: 1, letterSpacing: "0.3em" }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                  className="text-gold-400 font-medium uppercase text-xs leading-none"
                >
                  Visionary Leader
                </motion.span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight"
              >
                A Legacy of <br />
                <span className="font-editorial italic text-gold-400 font-normal">
                  Integrity & Compassion
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed font-light"
              >
                Industrialist, philanthropist, and innovator. Ratan Tata transformed the Tata Group into a global powerhouse while maintaining an unwavering commitment to nation-building.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="btn-explore-bio"
                  onClick={() => onNavigate('biography')}
                  className="px-8 py-3 bg-gold-500 text-[#1a1a1a] text-xs font-bold uppercase tracking-widest hover:bg-[#ffe399] transition-all cursor-pointer shadow-md rounded-lg"
                >
                  Explore Journey
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  id="btn-explore-career"
                  onClick={() => onNavigate('career')}
                  className="px-8 py-3 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-widest hover:bg-gold-500/10 transition-all cursor-pointer rounded-lg shadow-sm"
                >
                  View Achievements
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Premium Portrait Vignette with Background Image and overlays */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative group w-72 h-96 sm:w-80 sm:h-[420px] md:w-[350px] md:h-[460px] rounded-2xl">
                <div className="absolute inset-4 -rotate-3 rounded-2xl bg-gradient-to-tr from-gold-500/20 to-[#410852]/20 group-hover:rotate-0 transition-transform duration-500" />
                <div className="absolute inset-0 rounded-2xl border border-gold-500/30 group-hover:scale-102 transition-transform duration-500" />
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-gold-500/10 to-[#1a1a1a]/10 opacity-75 group-hover:opacity-100 blur-sm transition-opacity duration-300" />

                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#1a1a1a] border-2 border-gold-400/20">
                  <SafeImage
                    src="/images/image 13.jpg"
                    fallbackSrc="/images/image 15.jpg"
                    alt="Ratan Tata majestic suit portrait with Tata building background"
                    className="w-full h-full object-cover object-center hover:-0 transition-all duration-700 brightness-105 contrast-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-gold-950/40 via-transparent to-transparent" />

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#1a1a1a]/90 backdrop-blur-sm border border-gold-500/30 shadow-lg text-left"
                  >
                    <h3 className="font-display text-sm font-semibold text-white tracking-wide">
                      Ratan Naval Tata
                    </h3>
                    <p className="font-sans text-[10px] text-gold-400 font-medium tracking-wider uppercase mt-1">
                      1937 — 2024 • Ethical Industrial Icon
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CORE VISION HIGHLIGHTS BAR */}
      <section className="py-12 bg-[#410852] border-b border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#1a1a1a] border border-gold-500/20 hover:border-gold-500/40 shadow-sm hover:shadow-md transition-all flex items-start gap-4 text-left"
              >
                <div className="p-2.5 rounded-lg bg-[#410852] border border-gold-500/25">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-gold-500 uppercase tracking-widest font-semibold">{stat.title}</h4>
                  <div className="font-display text-lg font-bold text-white mt-1">{stat.value}</div>
                  <p className="font-sans text-xs text-slate-200 mt-1 leading-relaxed">{stat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TATA'S ETHICAL CREED BLOCK */}
      <section className="relative py-20 bg-navy-950 text-white overflow-hidden text-center">
        {/* Real background image with premium dark overlay and parallax/slow animation effect */}
        <div className="absolute inset-0 z-0">
          <SafeImage
            src="/images/image 15.jpg"
            fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
            alt="Corporate skyline"
            className="w-full h-full object-cover object-center opacity-15 scale-105"
          />
          <div className="absolute inset-0 bg-navy-950/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE SOLEMN CREED</span>
          <p className="font-editorial text-2xl sm:text-3xl md:text-4xl italic text-slate-100 leading-relaxed font-light">
            "I would say that one of the things I would like to do is to leave behind a sustainable world that continues to show mutual concern, respect and love."
          </p>
          <div className="w-12 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-navy-400">Ratan Naval Tata, Visionary Keynote Address</p>
        </div>
      </section>

      {/* SECTION 4: KEY LIFE PILLARS SHOWCASE */}
      <section className="py-24 bg-[#410852] border-b border-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1.5 rounded-full">
              Pillars of Influence
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white">
              Three Dimensions of <br />
              <span className="font-editorial italic text-gold-400 font-normal">Our Honorary Chairman</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
            {corePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="relative group rounded-2xl overflow-hidden shadow-md border border-gold-500/20 bg-[#1a1a1a] hover:border-gold-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Background image preview with zoom hover */}
                <div className="relative h-48 overflow-hidden">
                  <SafeImage
                    src={pillar.bg}
                    alt={pillar.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 group-hover:-0 brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent" />
                  <div className="absolute top-4 right-4 p-2 bg-[#1a1a1a]/90 rounded-lg border border-gold-500/20">
                    {pillar.icon}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-semibold">
                      {pillar.role}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mt-1.5 mb-3 group-hover:text-gold-400 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-200 leading-relaxed font-light">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW PREMIUM SECTION A: THE ARTISAN OF QUIET PASSIONS */}
      <section className="py-24 bg-[#1a1a1a] border-b border-gold-500/10 relative overflow-hidden">
        {/* Ambient atmospheric backdrop */}
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest px-4 py-1.5 bg-[#410852] border border-gold-500/15 rounded-full">
              Beyond the Boardroom
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
              Quiet Passions of a <br />
              <span className="font-editorial italic text-gold-400 font-normal">Sovereign Culturist</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Away from corporate balancing acts and geopolitical negotiations, Ratan Tata cultivated deep personal devotions that shaped his inner design language and exceptional empathy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Passion Card 1 - Aviation */}
            <div className="group bg-[#410852] rounded-2xl border border-gold-500/15 p-8 flex flex-col justify-between hover:border-gold-500/35 hover:-translate-y-1.5 transition-all duration-350 shadow-sm text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent pointer-events-none" />
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-gold-500/20 flex items-center justify-center text-gold-400 group-hover:scale-105 transition-transform duration-300">
                  <Plane className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-bold">AVIATION COMMAND</span>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-400 transition-colors">Wings of a Jet Pilot</h3>
                  <p className="font-sans text-xs text-slate-250 leading-relaxed font-light">
                    A certified commercial pilot who loved flying solo. In 2007, at the age of 69, Ratan made international aviation news by co-piloting a supersonic F-16 Falcon fighter jet at the Bangalore Aero Show.
                  </p>
                </div>
              </div>
              <div className="relative h-32 rounded-xl overflow-hidden mt-6 border border-gold-500/10">
                <SafeImage
                  src="/images/image 16.jpg"
                  fallbackSrc="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                  alt="Jet fighter aircraft cutting sky"
                  className="w-full h-full object-cover object-center contrast-125 group-hover:scale-105 group-hover:-0 transition-all duration-500 animate-fade-in"
                />
              </div>
            </div>

            {/* Passion Card 2 - Architecture */}
            <div className="group bg-[#410852] rounded-2xl border border-gold-500/15 p-8 flex flex-col justify-between hover:border-gold-500/35 hover:-translate-y-1.5 transition-all duration-350 shadow-sm text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent pointer-events-none" />
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-gold-500/20 flex items-center justify-center text-gold-400 group-hover:scale-105 transition-transform duration-300">
                  <PenTool className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-bold">STRUCTURAL ETHOS</span>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-400 transition-colors">An Architect's Eye</h3>
                  <p className="font-sans text-xs text-slate-250 leading-relaxed font-light">
                    Graduating with a Bachelor of Architecture from Cornell University in 1962, he approached industrial strategy with a designer’s structural rigor, emphasizing clean grids, scale, and high visual grace.
                  </p>
                </div>
              </div>
              <div className="relative h-32 rounded-xl overflow-hidden mt-6 border border-gold-500/10">
                <SafeImage
                  src="/images/image 17.jpg"
                  fallbackSrc="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
                  alt="Modern minimalist architecture building detail"
                  className="w-full h-full object-cover object-center group-hover:scale-105 group-hover:-0 transition-all duration-500"
                />
              </div>
            </div>

            {/* Passion Card 3 - Canines */}
            <div className="group bg-[#410852] rounded-2xl border border-gold-500/15 p-8 flex flex-col justify-between hover:border-gold-500/35 hover:-translate-y-1.5 transition-all duration-350 shadow-sm text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent pointer-events-none" />
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-gold-500/20 flex items-center justify-center text-gold-400 group-hover:scale-105 transition-transform duration-300">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="space-y-3">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 font-bold">KINDRED SPIRITS</span>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-400 transition-colors">Bombay House Strays</h3>
                  <p className="font-sans text-xs text-slate-250 leading-relaxed font-light">
                    An immense advocate for animal welfare. He famously ordained that street-rescued canines must be welcomed inside Tata’s corporate lobbies with climate-controlled areas and regular health check-ups.
                  </p>
                </div>
              </div>
              <div className="relative h-32 rounded-xl overflow-hidden mt-6 border border-gold-500/10">
                <SafeImage
                  src="/images/image 12.jpg"
                  fallbackSrc="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800"
                  alt="Loyal gentle dog companion"
                  className="w-full h-full object-cover object-center group-hover:scale-105 group-hover:-0 transition-all duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: THE GLOBAL FOOTPRINT BANNER */}
      <section className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden">
        {/* Premium corporate banner of Ratan Tata, overlayed */}
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 11.png"
            fallbackSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
            alt="International trade map background"
            className="w-full h-full object-cover object-center opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs tracking-widest text-gold-400 uppercase font-semibold">GLOBAL ASCENDANCY</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
              An Empire Reaching <br />
              <span className="font-editorial italic text-gold-400">Every Corner of the Globe</span>
            </h2>
            <p className="font-sans text-sm text-slate-200 max-w-xl leading-relaxed font-light">
              Under Ratan Tata's stewardship, the Tata Group successfully broke through national boundaries. By orchestrating multi-billion dollar acquisitions of standard international stalwarts, they gained strong operational holds in tea, steel, high-end computing, chemicals, and hospitality.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => onNavigate('career')}
                className="px-6 py-2.5 bg-gold-500 text-[#1a1a1a] text-xs font-bold uppercase tracking-widest hover:bg-[#ffe399] transition-colors rounded-lg shadow-sm cursor-pointer"
              >
                M&A Acquisitions
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
              <span className="font-display text-2xl font-light text-gold-400">100+</span>
              <p className="font-sans text-xs text-slate-300 mt-1 uppercase tracking-wider">Countries Operated In</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
              <span className="font-display text-2xl font-light text-gold-400">$100B+</span>
              <p className="font-sans text-xs text-slate-300 mt-1 uppercase tracking-wider">Group Market Cap</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
              <span className="font-display text-2xl font-light text-gold-400">50x+</span>
              <p className="font-sans text-[10px] text-slate-300 mt-1 uppercase tracking-wider">Multiplier in Profit</p>
            </div>
            <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
              <span className="font-display text-2xl font-light text-gold-400">935k+</span>
              <p className="font-sans text-xs text-slate-300 mt-1 uppercase tracking-wider">Global Workers</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW PREMIUM SECTION B: EPOCHS OF EXCELLENCE TIMELINE */}
      <section className="py-24 bg-[#1a1a1a] border-b border-gold-500/10 relative overflow-hidden">
        {/* Timeless background graphics */}
        <div className="absolute top-10 left-1/3 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest px-4 py-1.5 bg-[#410852] border border-gold-500/15 rounded-full">
              Chronicle of Landmarks
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
              Epochs of <br />
              <span className="font-editorial italic text-gold-400 font-normal">Landmark Progress</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Mapping four key historic periods where Ratan’s bold decision-making and deep humane vision rewrote corporate history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto relative z-10">

            {/* Decadal Epoch 1 */}
            <div className="p-6 rounded-2xl bg-[#410852] border border-gold-500/15 hover:border-gold-500/35 transition-all duration-300 text-left group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-black text-gold-400/40 group-hover:text-gold-400 transition-colors">1962</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">FOUNDATION</span>
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2 leading-tight">The Blast Furnace Floor</h4>
              <p className="font-sans text-xs text-slate-300 leading-relaxed font-light">
                Started on the plant floor of Tata Steel in Jamshedpur, shoveling limestone and operating furnaces alongside laborers to learn grassroots operations.
              </p>
              <div className="w-1/3 h-0.5 bg-gold-500/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>

            {/* Decadal Epoch 2 */}
            <div className="p-6 rounded-2xl bg-[#410852] border border-gold-500/15 hover:border-gold-500/35 transition-all duration-300 text-left group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-black text-gold-400/40 group-hover:text-gold-400 transition-colors">1991</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">ASCENSION</span>
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2 leading-tight">Appointed Group Chairman</h4>
              <p className="font-sans text-xs text-slate-300 leading-relaxed font-light">
                Succeeded J.R.D. Tata during India's economic liberalization. Safely consolidated power and aligned fragmented holding structures into a unified brand.
              </p>
              <div className="w-1/3 h-0.5 bg-gold-500/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>

            {/* Decadal Epoch 3 */}
            <div className="p-6 rounded-2xl bg-[#410852] border border-gold-500/15 hover:border-gold-500/35 transition-all duration-300 text-left group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-black text-gold-400/40 group-hover:text-gold-400 transition-colors">2008</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">EXPANSION</span>
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2 leading-tight">Global Acquisitions & Nano</h4>
              <p className="font-sans text-xs text-slate-350 leading-relaxed font-light">
                Acquired Jaguar Land Rover to secure premium engineering, while launching the revolutionary Rs 1 Lakh Tata Nano to bring safe automobiles to common families.
              </p>
              <div className="w-1/3 h-0.5 bg-gold-500/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>

            {/* Decadal Epoch 4 */}
            <div className="p-6 rounded-2xl bg-[#410852] border border-gold-500/15 hover:border-gold-500/35 transition-all duration-300 text-left group">
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-black text-gold-400/40 group-hover:text-gold-400 transition-colors">2024</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#ffcc33] font-bold">ETERNAL RETREAT</span>
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2 leading-tight">National Farewell</h4>
              <p className="font-sans text-xs text-slate-305 leading-relaxed font-light">
                Passed away peacefully on October 9. Honored with a state funeral and national mourning, a timeless symbol of humbleness and high dignity.
              </p>
              <div className="w-1/3 h-0.5 bg-gold-500/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: HOME MEMORIAL PORTAL / STATE GRID */}
      <section className="py-24 bg-[#410852] border-t border-gold-500/10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center mx-auto text-gold-400 border border-gold-500/25">
            <Users className="w-6 h-6" />
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white">
              Scribe Your Note on the <br />
              <span className="font-editorial italic text-gold-400 font-normal">Global Memorial Ledger</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
              We have set up an interactive citizen tribute record stream inside the Tribute page. Submit your message, read what others from round the world have written, and share the ethical legacy.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-3 bg-gold-500 text-[#1a1a1a] text-xs font-bold uppercase tracking-widest hover:bg-[#ffe399] transition-all cursor-pointer shadow-md rounded-lg"
          >
            Leave Tribute Message
          </button>
        </div>
      </section>

    </div>
  );
}
