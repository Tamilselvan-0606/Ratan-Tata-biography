import React, { useState } from 'react';
import { BookOpen, GraduationCap, Compass, Award, ShieldCheck, HeartPulse, Users, Star, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { timelineData, introParagraphs } from '../data';
import { SafeImage } from './SafeImage';

export default function Biography() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Milestones' },
    { id: 'Early Life', label: 'Early Life & Ed' },
    { id: 'Leadership', label: 'Leadership' },
    { id: 'Acquisition', label: 'Acquisitions' },
    { id: 'Legacy', label: 'Legacy & Passing' }
  ];

  const filteredTimeline = timelineData.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const personalValues = [
    {
      title: "Humility",
      description: "Known to travel in economy class and walk among shop workers. When receiving life-time awards or interacting with interns, he acted with genuine personal modesty.",
      icon: <Users className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Uncompromising Integrity",
      description: "Refused to pay bribes, ensuring that the Tata Group maintained the absolute gold standard of enterprise trust, even when it cost vital commercial approvals.",
      icon: <ShieldCheck className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Profound Compassion",
      description: "Directly dedicated Tata profits to hospitals, cancer care, clean energy, and rescued stray animals. Put human well-being above mere shareholder statements.",
      icon: <HeartPulse className="w-5 h-5 text-gold-500" />
    },
    {
      title: "Bold Innovation",
      description: "Challenged standard limits to construct the Nano project, support software engineering via TCS, and create groundbreaking products like water purification systems for poor villagers.",
      icon: <Compass className="w-5 h-5 text-gold-500" />
    }
  ];

  const humilityStories = [
    {
      title: "The Jamshedpur Furnace Floor",
      text: "When returning from Cornell in 1962, Ratan rejected a comfortable white-collar corporate post at IBM. He chose instead to get dirt on his knees, shovelling coal and limestone directly inside the furnace bays of Tata Steel for months to fully understand blue-collar realities.",
      img: "/images/Image2.jpeg"
    },
    {
      title: "The Economy Cabin Standard",
      text: "Despite managing a global empire of private jets and luxury hotels, Ratan Tata was constantly seen traveling in standard commercial economy class. Flying back from overseas boards, he carried his own suitcases and waited patiently in lines with normal citizens.",
      img: "/images/image 6.jpeg"
    },
    {
      title: "The Silent Bombay House Companion",
      text: "Ratan ordered that Bombay House, the group headquarters, should open its gates to stray dogs during monsoon rains. He regularly visited domestic shelters, feed the strays by hand, and constructed a modern dedicated animal sanctuary to care for abandoned dogs.",
      img: "/images/image8.webp"
    }
  ];

  return (
    <section id="biography" className="py-12 bg-[#410852] text-[#FDF7FF]">

      {/* SECTION 1: BIOGRAPHY HERO BANNER */}
      <div className="relative py-24 bg-[#1a1a1a] text-white overflow-hidden border-b border-gold-500/10 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 15.jpg"
            fallbackSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
            alt="Space history timeline particles"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-[#1a1a1a]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE ARCHITECT OF MORALS</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            The Biography of <br />
            <span className="font-editorial italic text-gold-400">A Compassionate Leader</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-200 max-w-xl mx-auto leading-relaxed font-light">
            An comprehensive documentation of Ratan Tata's early education, the values drilled by Lady Navajbai Tata, and his ascension to the status of a global corporate statesman.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: EARLY CHILDHOOD & ROOTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Chapter I
            </span>
            <h2 className="font-display text-3xl font-light text-white">
              Lady Navajbai & <br />
              <span className="font-editorial italic text-gold-400">The Upbringing of Character</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Born on Dec 28, 1937, into one of India's most respected lineages, Ratan Tata's childhood was defined by transition. His parents separated early-stage, and he was raised primarily by his grandmother, Lady Navajbai Tata. She instilled in him crucial values of moral restraint, an absolute insistence on dignity, and never boasting about wealth.
            </p>
            <div className="p-4 rounded-xl bg-[#1a1a1a] border border-gold-500/20 text-left">
              <p className="font-editorial italic text-gold-200 text-sm">
                "She raised me to be a honest human being first. Commercial accolades are superficial, but internal grace is permanent."
              </p>
              <span className="font-mono text-[9px] uppercase text-slate-300 tracking-widest block mt-2">— Ratan Tata, Memoir Reflection</span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 20.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800"
                alt="Vintage family portrait concept"
                className="w-full h-full object-cover object-center brightness-75 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                Mumbai • Vintage Heritage Backdrop
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: CORNELL YEARS & CALLING */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 lg:flex-row-reverse border-t border-gold-500/10 pt-16">
          <div className="lg:col-span-6 lg:order-2 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
              Chapter II
            </span>
            <h2 className="font-display text-3xl font-light text-white">
              Cornell University & <br />
              <span className="font-editorial italic text-gold-400">The Architect's Core Perspective</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Ratan traveled to Cornell University in New York to follow his deep passion for structural architecture and design. This was a direct point of disagreement with his father, who desired he study corporate management. Working hard through studio nights, his structural training gave him a keen aesthetic eye for lines, balance, and proportions—an asset that would later shape his elegant approach to global product layout.
            </p>
            <div className="flex gap-4">
              <div className="text-left">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">1962 Graduate</span>
                <p className="font-sans text-xs text-slate-300">B.Arch & Structuring Engineering</p>
              </div>
              <div className="border-l border-gold-500/20 pl-4 text-left">
                <span className="font-mono text-[10px] text-gold-400 uppercase font-bold">Design Focus</span>
                <p className="font-sans text-xs text-slate-300">Shaped his corporate strategy visual style</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-gold-500/10 max-h-96">
              <SafeImage
                src="/images/image 10.jpeg"
                fallbackSrc="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800"
                alt="Cornell University campus vintage look"
                className="w-full h-full object-cover object-center brightness-75 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/80 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-left font-mono text-[10px] uppercase tracking-wider">
                Ithaca, NY • Architecture Studio View
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: ACADEMIC BACKGROUND DETAILS */}
        <div className="py-16 border-t border-gold-500/10 mb-20 text-center">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold">THE ACADEMIC SHIELD</span>
            <h3 className="font-display text-2xl font-light text-white">Educational Groundwork</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/20 text-left">
              <div className="flex justify-between items-start mb-4">
                <GraduationCap className="text-gold-400 w-8 h-8" />
                <span className="font-mono text-xs text-slate-300 font-bold">1959-1962</span>
              </div>
              <h4 className="font-display text-lg font-bold text-white">Cornell University, Ithaca</h4>
              <p className="font-sans text-xs text-slate-200 mt-2 leading-relaxed">
                Completed five detailed semesters of structural drawings, modern architectural science, planning paradigms, and engineering basics under expert guidance.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/20 text-left">
              <div className="flex justify-between items-start mb-4">
                <GraduationCap className="text-gold-400 w-8 h-8" />
                <span className="font-mono text-xs text-slate-300 font-bold">1975</span>
              </div>
              <h4 className="font-display text-lg font-bold text-white">Harvard Business School</h4>
              <p className="font-sans text-xs text-slate-200 mt-2 leading-relaxed">
                Enrolled inside the highly prestigious Harvard Advanced Management Program (AMP), absorbing strategic accounting, international market dynamics, and leadership ethics.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 5: INTERACTIVE CHRONOLOGICAL TIMELINE */}
        <div className="border-t border-gold-500/10 pt-16 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-light text-white">
              Chronological Path (1937–2024)
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-200">Filter key events in Ratan Tata's professional journey.</p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`bio-filter-${cat.id}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpandedIndex(null);
                }}
                className={`px-4 py-2 rounded-full font-display text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${activeCategory === cat.id
                    ? 'bg-gold-500 text-[#1a1a1a] shadow-md'
                    : 'bg-[#1a1a1a] text-gold-400 hover:bg-[#1a1a1a]/80 border border-gold-500/20'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Chronological Timeline Cards */}
          <div className="relative border-l-2 border-gold-500/20 ml-4 sm:ml-8 max-w-4xl mx-auto space-y-8 text-left">
            {filteredTimeline.map((item, index) => {
              const isExpanded = expandedIndex === index;
              return (
                <div key={item.year} className="relative pl-8 sm:pl-12 group">
                  <div className="absolute -left-3 top-2.5 w-6 h-6 rounded-full border-4 border-[#410852] bg-gold-500 shadow-md transition-transform group-hover:scale-125 z-10" />

                  <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-gold-500/20 shadow-xs hover:border-gold-500/40 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gold-500/10 pb-3 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-2xl font-black text-gold-400">
                          {item.year}
                        </span>
                        <span className="px-2 py-0.5 rounded-md font-mono text-[9px] uppercase tracking-wider font-semibold border bg-[#410852] border-gold-500/20 text-gold-400">
                          {item.category}
                        </span>
                      </div>
                      <span className="font-display text-sm font-semibold text-white">
                        {item.title}
                      </span>
                    </div>

                    <p className="font-sans text-sm text-slate-200 leading-relaxed">
                      {item.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-gold-500/10 font-sans text-xs sm:text-sm text-slate-300 leading-relaxed space-y-2">
                            <p>{item.content}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      id={`btn-expand-timeline-${item.year}`}
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="mt-3.5 inline-flex items-center gap-1 font-display text-xs font-bold text-gold-400 hover:text-gold-300 uppercase tracking-widest cursor-pointer"
                    >
                      {isExpanded ? "Show Less" : "Read Full Story"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 6: NOSTALGIA & DEEP HUMILITY */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold animate-pulse">LIVING WITNESS STATEMENTS</span>
            <h3 className="font-display text-3xl sm:text-4xl font-light text-white">
              Sagas of Everyday Grace
            </h3>
            <p className="font-sans text-sm sm:text-base text-slate-200">
              True historical chapters showcasing how he embodied humility on an everyday basis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {humilityStories.map((story, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 flex flex-col justify-between hover:border-gold-500/30 hover:scale-[1.015] transition-all duration-300"
              >
                <div>
                  <div className="relative h-44 rounded-xl overflow-hidden mb-4 border border-gold-500/10">
                    <SafeImage
                      src={story.img}
                      fallbackSrc="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800"
                      alt={story.title}
                      className="w-full h-full object-cover object-center hover:-0 transition-all duration-300"
                    />
                  </div>
                  <h4 className="font-display text-lg font-bold text-white mb-2">{story.title}</h4>
                  <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">{story.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 7: PHILOSOPHY & CHARACTER SHIELD */}
        <div className="border-t border-gold-500/10 pt-16 mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="font-mono text-xs text-gold-400 uppercase tracking-widest font-semibold px-4 py-1 bg-[#1a1a1a] rounded-full border border-gold-500/20">THE MORAL SHIELD</span>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-white leading-tight">
              Framework of <br />
              <span className="font-editorial italic text-gold-400">Uncompromising Morality</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              Ratan Tata’s decisions were never solely guided by balance sheets. His entire operational framework rested on three foundational moral anchors which he refused to compromise, even under intense commercial pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">01</span>
              <h3 className="font-display text-xl font-bold text-white">Silence over Retaliation</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                When faced with aggressive media campaigns, public criticisms, or corporate hostility, Ratan Tata famously chose dignified silence. He believed that work, resilience, and eventually long-term institutional performance would answer every critic far better than defensive messaging.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">02</span>
              <h3 className="font-display text-xl font-bold text-white">National Duty First</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                To him, the Tata Group was not merely a private business house but an industrial arm of the nation. In moments of crisis—such as the 26/11 Mumbai attacks or national vaccine drives—every resource, luxury suite, and logistic vehicle under Tata command was immediately reallocated to public welfare.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-gold-500/15 hover:border-gold-500/35 hover:scale-[1.015] transition-all duration-350 text-left space-y-4">
              <span className="font-mono text-2xl font-black text-gold-500/35">03</span>
              <h3 className="font-display text-xl font-bold text-white">The Human Quotient</h3>
              <p className="font-sans text-sm text-slate-300 leading-relaxed font-light">
                "Leadership is about taking care of those who stand behind you." This perspective ensured that in times of economic downcycles, the Tata Group prioritised maintaining blue-collar wages and establishing medical funds over temporary stock performance.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 8: GLOBAL LAURELS & RECOGNITION */}
        <div className="border-t border-gold-500/10 pt-16 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-gold-500/15 min-h-[350px] p-8 flex flex-col justify-between text-left">
              <div className="absolute inset-0 bg-[#1a1a1a]/75 z-10" />
              <SafeImage
                src="/images/image 20.jpg"
                fallbackSrc="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
                alt="Architecture and pillars of world institutions"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
              />
              <div className="relative z-20 flex flex-col h-full justify-between">
                <Star className="w-12 h-12 text-gold-500 animate-pulse" />
                <div className="space-y-2 mt-12">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400">UNIVERSAL ACCLAIM</span>
                  <h4 className="font-display text-2xl font-bold text-white leading-tight">Statesman of the World</h4>
                  <p className="font-sans text-sm text-slate-300 font-light">
                    Honored by global governments and top academic guilds for rewriting corporate metrics.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-mono text-xs text-gold-400 font-semibold uppercase tracking-widest bg-[#1a1a1a] border border-gold-500/20 px-3 py-1 rounded-full">
                Global Honors
              </span>
              <h3 className="font-display text-3xl font-light text-white leading-tight">
                Accolades of a <br />
                <span className="font-editorial italic text-gold-400">Global Citizen</span>
              </h3>
              <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed font-light">
                Ratan Tata was conferred some of the highest civilian medals internationally, signifying that his humanitarian approach stood tall as a universal reference.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-xs text-gold-400 font-black">INDIA (2008)</span>
                  <h4 className="font-display text-base font-bold text-white mt-1">Padma Vibhushan</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1">The nation’s second-highest civilian honor, celebrating his service and pioneering economic vision.</p>
                </div>
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-xs text-gold-400 font-black">UNITED KINGDOM (2014)</span>
                  <h4 className="font-display text-base font-bold text-white mt-1">GBE Knight Commander</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1">Conferred Honorary Knight Grand Cross of the Order of the British Empire by Queen Elizabeth II.</p>
                </div>
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-xs text-gold-400 font-black">AUSTRALIA (2023)</span>
                  <h4 className="font-display text-base font-bold text-white mt-1">Officer of the Order of Australia</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1">Recognizing his outstanding commitment to bilateral commercial ties and community welfare.</p>
                </div>
                <div className="p-5 rounded-xl bg-[#1a1a1a] border border-gold-500/10">
                  <span className="font-mono text-xs text-gold-400 font-black">ACADEMIA</span>
                  <h4 className="font-display text-base font-bold text-white mt-1">Honorary Doctorates</h4>
                  <p className="font-sans text-xs text-slate-300 mt-1">Awarded degrees from Cornell, Harvard, Yale, and Cambridge for his legacy of ethics in management.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
