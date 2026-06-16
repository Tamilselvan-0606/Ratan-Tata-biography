import React, { useState } from 'react';
import { Award, TrendingUp, ChevronRight, GraduationCap, Compass, Landmark, Briefcase, Sparkles, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { achievementsData, awardsData } from '../data';
import { SafeImage } from './SafeImage';

export default function Career() {
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(null);

  const selectedAchievement = achievementsData.find(a => a.id === selectedAchievementId);

  return (
    <section id="career" className="py-12 bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: SUCCESSION BANNER */}
      <div className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden border-b border-gold-500/10 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 11.png"
            fallbackSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1600"
            alt="Corporate strategy meeting board"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#1a1a1a]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE ENTERPRISE ODYSSEY</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            Building a Global <br />
            <span className="font-editorial italic text-gold-400">Industrial Powerhouse</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
            When succeeding J.R.D. Tata in 1991, Ratan Tata restructured the sprawling group into a coherent global giant, multiplying profits and proving India's capacity on the world stage.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: GLOBAL M&A EXPANSION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Pillar I
            </span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              The Conquest of <br />
              <span className="font-editorial italic text-gold-400">Global Industrial Icons</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Ratan Tata recognized that absolute geographical diversification was required to survive modern cyclical recessions. In 2000, he orchestrated Tata Tea's purchase of the original British brand <strong>Tetley</strong>. This was followed by the $12.1 billion acquisition of Anglo-Dutch steel manufacturer <strong>Corus</strong> in 2007, and the legendary acquisition and subsequent turnaround of luxury motoring marques <strong>Jaguar Land Rover</strong> in 2008.
            </p>
            <div className="p-4 border-l-4 border-gold-500 bg-[#1a1a1a] border border-gold-500/10">
              <span className="font-display text-xs font-semibold text-gold-400 uppercase tracking-wider block">M&A Strategy Result:</span>
              <p className="font-sans text-xs text-slate-200 mt-1">
                More than 60% of the entire Tata Sons revenue flow is now derived directly from foreign sales in 100+ countries.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 3.avif"
                fallbackSrc="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800"
                alt="Luxury automotive concept wheel"
                className="w-full h-full object-cover object-center brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                Jaguar Land Rover Acquisition View
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: AUTOMOTIVE DEMOCRATIZATION (NANO) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 lg:flex-row-reverse border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 lg:order-2 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Pillar II
            </span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              The Tata Nano Project <br />
              <span className="font-editorial italic text-gold-400">Democratizing Safe Mobility</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Conceived entirely from a point of compassion, Ratan witnessed a family of four riding on a single scooter during a torrential monsoon rain, slipping on public oil patches. He set the target of producing a modern passenger vehicle costing just ₹1 Lakh ($2,500) to keep families safe. Although marketing hurdles arose, the car remains an celebrated masterpiece of frugal Indian automotive design and minimalist patent sciences.
            </p>
            <div className="flex gap-4">
              <div className="text-left">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Patents Filed</span>
                <p className="font-sans text-xs text-slate-300">Over 100+ low-cost components</p>
              </div>
              <div className="border-l border-gold-500/20 pl-4 text-left">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Ethical Target</span>
                <p className="font-sans text-xs text-slate-300">Passenger safety above profit margin</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 18.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800"
                alt="Automotive factory and cars"
                className="w-full h-full object-cover object-center brightness-95 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                Minimalist Mechanical Innovation
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: THE DIGITAL CORNERSTONE (TCS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Pillar III
            </span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              The Software Pioneer <br />
              <span className="font-editorial italic text-gold-400">Scaling TCS into Global Computing</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              While other conglomerates ignored the tech revolution, Ratan aggressively backed Tata Consultancy Services (TCS), realizing its IPO in 2004. By investing in international coding centers and data structures, TCS grew to become India's most highly valued technology group, establishing India as the undisputed backend of the global digital revolution.
            </p>
            <div className="flex gap-4">
              <div className="text-left">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">600,000+ Personnel</span>
                <p className="font-sans text-xs text-slate-300">Creating high-tier technology jobs</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 15.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800"
                alt="Cyber software lines background"
                className="w-full h-full object-cover object-center brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                TCS Global Computing Infrastructure
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: AIR INDIA SACRED HOMECOMING */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 lg:flex-row-reverse border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-7 lg:order-2 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Pillar IV
            </span>
            <h2 className="font-display text-3xl font-light text-white leading-[1.15]">
              Air India Reclaimed <br />
              <span className="font-editorial italic text-gold-400">The Spiritual Flight Home</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Tata Airlines was originally chartered by legend J.R.D. Tata in 1932, setting the absolute benchmark of global aviation luxury. In 1953, the airline was forcefully nationalized. In 2021, under Ratan Tata's guidance, the group successfully re-acquired the airline for ₹18,000 crore. Ratan shared a nostalgic illustration welcoming the airlines back—commemorating a heartfelt homecoming that fulfilled a decades-old corporate pledge.
            </p>
            <div className="p-4 rounded-xl bg-[#1a1a1a] border border-gold-500/20 text-left">
              <span className="font-mono text-[9px] uppercase text-gold-400 tracking-wider">Spiritual Statement (2021)</span>
              <p className="font-sans text-xs italic text-slate-200 mt-1 leading-relaxed">
                "Welcome back, Air India! J.R.D. Tata would have been overjoyed today."
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 19.JPG"
                fallbackSrc="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=800"
                alt="Vintage passenger airplane wing"
                className="w-full h-full object-cover object-center brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                Air India • Emotional Landmark
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: THE MEDALS OF ETHICAL LEADERSHIP */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">TATA CABINET OF DISTINCT HOURS</span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-white">
              Civic Honors & Distinctions
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-200">
              International awards representing Ratan's towering integrity and cross-border commercial service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20">
            {awardsData.map((award, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/20 shadow-xs hover:border-gold-500/40 transition-all text-left flex flex-col justify-between group hover:-translate-y-1 duration-300"
              >
                <div className="space-y-4">
                  <div className="p-2.5 w-11 h-11 rounded-full bg-[#410852] text-gold-400 border border-gold-500/25 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-display text-2xl font-black text-gold-400">{award.year}</span>
                    <h4 className="font-display text-base font-bold text-white mt-1 leading-tight group-hover:text-gold-400 transition-colors">
                      {award.name}
                    </h4>
                    <p className="font-mono text-[9px] text-slate-350 uppercase tracking-widest mt-0.5">{award.organization}</p>
                  </div>
                </div>
                <p className="font-sans text-sm text-slate-300 mt-5 leading-relaxed border-t border-gold-500/10 pt-3">
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 7: VENTURE CAPITAL & THE NEXT GEN STARTUPS */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
                Venture Capital & Legacy
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
                Empowering India's <br />
                <span className="font-editorial italic text-gold-400">Next-Generation Pioneers</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                In his golden years, Ratan Tata chose not to rest on his corporate achievements. Instead, he recognized the sheer force of youth-led technological disruption. He set up personal funds to back early-stage startup ventures, not for short-term dividends, but to coach promising founders on the absolute importance of clean, professional, and ethical corporate systems.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Venture Strategy</span>
                  <p className="font-sans text-sm text-slate-350 mt-1">Providing initial validation, board-level discipline, and operational integrity over rapid speculative exit targets.</p>
                </div>
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Incubating Icons</span>
                  <p className="font-sans text-sm text-slate-350 mt-1">Directly backed trailblazing Indian names like Ola Cabs, Paytm, Lenskart, Urban Company, and Snapdeal during critical funding stages.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 mr-auto">
              <div className="relative rounded-2xl overflow-hidden border border-gold-500/15 max-h-96">
                <SafeImage
                  src="/images/image 4.avif"
                  fallbackSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
                  alt="Young business founders chatting"
                  className="w-full h-full object-cover object-center hover:-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                  Incubating Digital Ecosystems
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 8: THE INTERACTIVE TATA LEADERSHIP DECALOGUE */}
        <div className="border-t border-gold-500/10 pt-16 mb-12">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold px-4 py-1 bg-[#1a1a1a] rounded-full border border-gold-500/20">LEADERSHIP MATRIX</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
              The Tata Governance <br />
              <span className="font-editorial italic text-gold-400">Core Decalogue</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              How did one leader steer over 100 operating entities with disparate work cultures? His approach combined absolute local autonomy with clear, unified, and uncompromised ethical rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/40 text-left space-y-3 group hover:-translate-y-1 transition-all duration-300">
              <div className="font-mono text-lg font-black text-gold-500">01</div>
              <h4 className="font-display text-base font-bold text-white">Trust & Devolution</h4>
              <p className="font-sans text-sm text-slate-350 leading-relaxed font-light">
                Empowered specialized corporate CEOs with full fiscal authority and day-to-day autonomy, demanding only clean ethics at auditing reviews.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/40 text-left space-y-3 group hover:-translate-y-1 transition-all duration-300">
              <div className="font-mono text-lg font-black text-gold-500">02</div>
              <h4 className="font-display text-base font-bold text-white">Clean Consolidation</h4>
              <p className="font-sans text-sm text-slate-350 leading-relaxed font-light">
                Restructured cross-holdings inside Tata Sons to remove overlapping businesses, creating highly streamlined corporate lines of international reporting.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/40 text-left space-y-3 group hover:-translate-y-1 transition-all duration-300">
              <div className="font-mono text-lg font-black text-gold-500">03</div>
              <h4 className="font-display text-base font-bold text-white">Risk Resilience</h4>
              <p className="font-sans text-sm text-slate-350 leading-relaxed font-light">
                Maintained cash-rich reserve accounts inside holding companies to defend subsidiaries during worldwide market declines or industrial cycles.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/40 text-left space-y-3 group hover:-translate-y-1 transition-all duration-300">
              <div className="font-mono text-lg font-black text-gold-500">04</div>
              <h4 className="font-display text-base font-bold text-white">Consensus & Grace</h4>
              <p className="font-sans text-sm text-slate-350 leading-relaxed font-light">
                Believed that aligning multiple minds through gentle conviction is the hallmark of enduring global alliances.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
