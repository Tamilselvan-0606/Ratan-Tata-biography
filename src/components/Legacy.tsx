import React, { useEffect, useState } from 'react';
import { Sparkles, Heart, Users, GraduationCap, ShieldCheck, HeartPulse, Activity, Landmark, TreePine } from 'lucide-react';
import { motion } from 'motion/react';
import { impactMetrics } from '../data';
import { SafeImage } from './SafeImage';

export default function Legacy() {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});

  // Animated counters on mount
  useEffect(() => {
    const intervals = impactMetrics.map((met) => {
      const target = met.value;
      const step = Math.ceil(target / 40);
      let tempCount = 0;

      const timer = setInterval(() => {
        tempCount += step;
        if (tempCount >= target) {
          tempCount = target;
          clearInterval(timer);
        }
        setCounts((prev) => ({ ...prev, [met.id]: tempCount }));
      }, 35);
      return { id: met.id, timer };
    });

    return () => {
      intervals.forEach((item) => clearInterval(item.timer));
    };
  }, []);

  const legacyFocusData = [
    {
      title: "The Tata Trusts Revolution",
      sub: "Institutional Benevolence",
      description: "Unlike international multi-billionaires who structure private foundations late in life, Ratan Tata's lineage established that 66% of the parent company's equity belongs to charitable trusts. Every rupee Tata Steel, TCS, or Tata Motors earns flows straight back into Indian hospitals, clean water reserves, and educational scholarships.",
      impact: "Structured wealth flow to society",
      accent: "66% Equity Channeled",
      bg: "/images/Image2.jpeg"
    },
    {
      title: "Specialized Small Animal Welfare",
      sub: "Compassion for Stray Animals",
      description: "Ratan Tata's love for street dogs is corporate legend. On his instructions, the historic corporate HQ of Tata Group (Bombay House) was outfitted with specialized temperature-controlled shelters, veterinary checkpoints, and organic food bars for stray dogs. In 2023, he realized his absolute dream by funding and establishing the Tata Small Animal Hospital in Mumbai—a ground-breaking multi-specialty pet diagnostics complex.",
      impact: "Asia's Premier Veterinary Hub",
      accent: "Animal Hospital Created",
      bg: "/images/image8.webp"
    },
    {
      title: "Nation Building & Academic Trust",
      sub: "Funding World-Class Education",
      description: "Believing that research defines a nation's sovereign strength, he funded massive wings: the Tata Hall at Harvard Business School, the Tata Scholarship Fund at Cornell University (specifically for deserving, low-income Indian scholars), and deep tech research blocks at Indian Institute of Technology (IIT) Bombay to design water filters and solar utilities.",
      impact: "Cornell Scholarship Wings",
      accent: "Deserving scholars funded",
      bg: "/images/image 10.jpeg"
    }
  ];

  return (
    <section id="legacy" className="py-12 bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: LEGACY BANNER */}
      <div className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden border-b border-gold-500/10 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 11.png"
            fallbackSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
            alt="Hand giving back to soil"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#1a1a1a]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE SOCIAL STEWARDSHIP</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            A Legacy Beyond <br />
            <span className="font-editorial italic text-gold-400">Shareholder Statements</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
            Discover how Ratan Tata channelled billions into healthcare, rural development, child nutrition, and water filtration, demonstrating that corporate profits belong fundamentally to societal upliftment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: TATA SONS EQUITY EXPLANATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Social Model
            </span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              The 66% Equity Mandate: <br />
              <span className="font-editorial italic text-gold-400">Institutionalized Altruism</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Unlike Western businesses where capital is compiled for decades and distributed in late-stage foundations, the Tata Group represents a unique paradigm of social trust. Around <strong>66% of the entire equity holding</strong> of Tata Sons (the parent holding company) is owned by humanitarian trusts: the Sir Dorabji Tata Trust and the Sir Ratan Tata Trust. As a consequence, two-thirds of the dividend returns of TCS, Tata Motors, and Tata Steel bypass private shareholders and deploy directly to rural clinics and community micro-grids.
            </p>
          </div>
          <div className="lg:col-span-1" />
          <div className="lg:col-span-4">
            <div className="p-8 rounded-3xl bg-[#1a1a1a] text-white border border-gold-500/15 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 rounded-full blur-xl pointer-events-none" />
              <Landmark className="w-12 h-12 text-gold-500 mx-auto mb-4" />
              <div className="font-display text-5xl font-black text-gold-400">66%</div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#FDF7FF] mt-2 block font-extrabold pb-0.5 animate-pulse">Of Parent Holding Company Owned By Humanitarian Sir Sir Sir Trusts</span>
            </div>
          </div>
        </div>

        {/* SECTION 3: KEY PHILANTHROPIC PILLARS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left mb-24 pt-12 border-t border-gold-500/10">
          {legacyFocusData.map((focus, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/10 shadow-xs hover:border-gold-500/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-40 rounded-xl overflow-hidden mb-2">
                  <SafeImage
                    src={focus.bg}
                    fallbackSrc="https://images.unsplash.com/photo-1469571486010-0b3b272d550a?auto=format&fit=crop&q=80&w=800"
                    alt={focus.title}
                    className="w-full h-full object-cover object-center scale-102 hover:scale-105 duration-500"
                  />
                  <div className="absolute inset-0 bg-[#1a1a1a]/25" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full font-mono text-[9px] uppercase tracking-wider font-semibold border bg-[#410852] border-gold-500/15 text-gold-400">
                  {focus.sub}
                </span>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {focus.title}
                </h3>
                <p className="font-sans text-xs text-slate-200 leading-relaxed font-light">
                  {focus.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-gold-500/10 flex items-center justify-between">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[9px] text-slate-350 uppercase tracking-widest">Triumph Area</span>
                  <span className="font-sans text-xs font-bold text-gold-400 mt-0.5">{focus.impact}</span>
                </div>
                <span className="font-mono text-[9px] text-gold-400 font-bold bg-[#410852] px-2 py-0.5 rounded border border-gold-500/10">
                  {focus.accent}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 4: INTERACTIVE DYNAMIC IMPACT METRICS */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#1a1a1a] text-white border border-gold-400/20 shadow-2xl mb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-navy-900/30 via-transparent to-transparent pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center relative z-10 border-b border-gold-500/10 pb-10 mb-10">
            {impactMetrics.map((met) => {
              let iconNode = <Users className="w-6 h-6 text-gold-400 mx-auto" />;
              if (met.iconName === 'GraduationCap') iconNode = <GraduationCap className="w-6 h-6 text-gold-400 mx-auto" />;
              if (met.iconName === 'HeartPulse') iconNode = <HeartPulse className="w-6 h-6 text-gold-400 mx-auto" />;
              if (met.iconName === 'MapPin') iconNode = <Activity className="w-6 h-6 text-gold-400 mx-auto" />;

              return (
                <div key={met.id} className="space-y-3.5 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center mx-auto">
                    {iconNode}
                  </div>
                  <div>
                    <div className="font-display text-4xl sm:text-5xl font-black text-gold-500 tracking-tight">
                      {counts[met.id] !== undefined ? counts[met.id] : 0}
                      {met.suffix}
                    </div>
                    <p className="font-display text-sm font-semibold text-white/95 mt-1.5">{met.label}</p>
                  </div>
                  <p className="font-sans text-[11px] sm:text-xs text-slate-200 leading-relaxed max-w-[200px] mx-auto font-light">
                    {met.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 text-left">
            <div className="max-w-xl">
              <h4 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Heart className="text-gold-400 w-5 h-5 animate-pulse" />
                The Sir Ratan Endowment Charter
              </h4>
              <p className="font-sans text-xs text-[#edd9b7] mt-1 leading-relaxed font-light">
                Challenging regional drought trends by constructing water filtration lines, setting up specialized rural mobile oncology laboratories, and fueling higher research in science blocks.
              </p>
            </div>
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-lg border border-gold-500/20 bg-gold-500/5">
              Over $1.2B allocated under his term
            </span>
          </div>
        </div>

        {/* SECTION 5: SMALL ANIMAL WELFARE SANCTUARY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">TRIBUTE TO ANIMAL COMPASSION</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-[1.15]">
              The Mumbai Small Animal Hospital: <br />
              <span className="font-editorial italic text-gold-400">Protecting Vulnerable Paws</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Ratan Tata was exceptionally touched by street animal distress. Under his personal guidance, stray dogs were given formal right-of-entry inside Bombay House, complete with warm shelter beds and feeding bowls. In 2023, he fully set up the Sir Small Animal Diagnostic Hospital in Mahalaxmi, Mumbai—a state-of-the-art diagnostic complex outfitted with ICU suites, MRI machines, and physical rehabilitation blocks to treat street animals with zero commercial bias.
            </p>
          </div>
          <div className="lg:col-span-5 mr-auto">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-80">
              <SafeImage
                src="/images/image 12.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800"
                alt="Happy golden dog looking forward"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* SECTION 5.1: THE RURAL WATER GRID & INTEGRITY */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
                Sovereign Living
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
                The Swach Water Grid <br />
                <span className="font-editorial italic text-gold-400">for Tribal Hamlets</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                Waterborne diseases remain the single highest driver of early infantile mortality in rural areas. Under Ratan Tata's direct patronage, the Tata Trusts designed and distributed <strong>Tata Swach</strong>—a gravity-based low-cost water purifier utilizing natural paddy husk ash and nano-silver technology. This was supported by custom village water filtration pipelines in over 5,000 disconnected mountain hamlets.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Zero Energy Needed</span>
                  <p className="font-sans text-sm text-slate-300 mt-1">Saves electricity costs, allowing remote off-grid tribal villages to access clean drinking reserves.</p>
                </div>
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Tribal Health Dividends</span>
                  <p className="font-sans text-sm text-slate-300 mt-1">Reduced regional cholera epidemics and waterborne infections by over 80% during peak monsoon vectors.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 mr-auto">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/15 max-h-96">
                <SafeImage
                  src="/images/image 6.jpeg"
                  fallbackSrc="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                  alt="Water droplets splashing representation"
                  className="w-full h-full object-cover object-center hover:-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                  The Clean Water Initiative
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5.2: THE DUAL ONCOLOGY PLATFORM */}
        <div className="border-t border-gold-500/10 pt-16 mb-20 text-left">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold px-4 py-1 bg-[#1a1a1a] rounded-full border border-gold-500/20">HEALTHCARE REVOLUTION</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
              Decentering Cancer Therapy <br />
              <span className="font-editorial italic text-gold-400">across Remote Provinces</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Historically, cancer patients from rural parts had to travel hundreds of miles to Mumbai's overcrowded Tata Memorial Hospital, suffering financial exhaustion. Ratan Tata pioneered a distributed "Hub and Spoke" cancer grid to construct tier-1 oncology setups in remote districts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">L1</span>
              <h3 className="font-display text-xl font-bold text-white">Comprehensive Hubs</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                Outfitting provincial centers with advanced chemotherapy, radiation machinery, and robotic surgical wings, fully matching global tier-1 standards.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">L2</span>
              <h3 className="font-display text-xl font-bold text-white">Spoke Units</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                Constructed regional diagnostic labs so chemotherapy cycles could be administered locally inside their home villages, cutting travel costs.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">L3</span>
              <h3 className="font-display text-xl font-bold text-white">Onco-Pathways</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                Trained over 10,000 regional doctors to execute early-stage biopsy screenings, discovering ailments before they reach complex stage-4 diagnostics.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 6: ETHICAL CORRESPONDENCE */}
        <div className="border-t border-gold-500/10 pb-12 pt-16">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#1a1a1a] border border-gold-500/10 max-w-4xl mx-auto text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-xl pointer-events-none" />
            <h4 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <TreePine className="text-gold-500 w-5 h-5" />
              The Continuing Roots
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-200 mt-2 leading-relaxed font-light">
              "Profits are transient, but a community's blessings are eternal." His physical presence passed away peacefully on October 9, 2024, but his ethical charter is permanently active. Led by Chairman N. Chandrasekaran and the various trustees of the Sir Sir Sir trusts, the Tata group is dedicated to walking forward as an ethical beacon of modern industry—where human dignity overrides minor gains.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
