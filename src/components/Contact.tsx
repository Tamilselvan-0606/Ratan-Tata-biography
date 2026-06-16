import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Send, MapPin, Mail, Sparkles, Navigation, Linkedin, Twitter, Instagram, Github, CheckCircle, MessageSquare, Heart, Landmark, Megaphone } from 'lucide-react';
import { SafeImage } from './SafeImage';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  subject: z.string().min(4, { message: 'Subject must be at least 4 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [tributes, setTributes] = useState([
    {
      name: "Aarav Mehta",
      location: "Mumbai, India",
      subject: "A Beacon of Light",
      message: "Ratan Tata Sir showed us that we can build massive global brands without ever compromising our integrity. His legacy lives forever inside our hearts."
    },
    {
      name: "Sarah Jenkins",
      location: "New York, USA",
      subject: "Cornell Scholarship Gratitude",
      message: "As a beneficiary of the Cornell Tata Scholarship fund, I owe my entire academic path to his generous, visionary mind. Rest in absolute peace, Sir."
    },
    {
      name: "Major Vikram Rathore",
      location: "Dehradun, India",
      subject: "The Steel of Integrity",
      message: "His work during the Mumbai terror attacks, personally visiting the families of every Taj Hotel worker and street vendor around, set the gold standard of human compassion."
    }
  ]);

  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate minor network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Add new tribute instantly to active live feed list
    setTributes([
      {
        name: data.name,
        location: data.location,
        subject: data.subject,
        message: data.message
      },
      ...tributes
    ]);

    setIsSubmitSuccess(true);
    reset();
    setTimeout(() => setIsSubmitSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-12 bg-white dark:bg-navy-950 text-navy-950 dark:text-white transition-colors duration-300">

      {/* SECTION 1: TRIBUTE BANNER */}
      <div className="relative py-24 bg-navy-950 text-white overflow-hidden border-b border-navy-900 mb-16">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/image 15.jpg"
            fallbackSrc="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=1600"
            alt="Candle memorial lights background"
            className="w-full h-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-navy-950/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs tracking-[0.4em] text-gold-400 uppercase">THE DIGITAL MEMORIAL REGISTER</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            Connect & Leave <br />
            <span className="font-editorial italic text-slate-300">Your Tribute Note</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-navy-300 max-w-xl mx-auto leading-relaxed font-light">
            We invite you to register your tribute message on our interactive citizens wall. Scribe what Ratan Tata's ethics meant to you, and browse thoughts post by users worldwide.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION 2: INTERACTIVE TRIBUTE REGISTER & LIVE FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">

          {/* Left Panel: The Interactive form */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#fcf9f5] dark:bg-navy-900/30 border border-gold-400/20 shadow-md text-left text-neutral-900 dark:text-white">
            <h3 className="font-display text-lg font-bold text-navy-950 dark:text-white border-b border-navy-100 dark:border-navy-850 pb-3 mb-6 flex items-center gap-2">
              <Sparkles className="text-gold-500 w-5 h-5 animate-pulse" />
              Scribe on the Memorial Wall
            </h3>

            {isSubmitSuccess && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span className="font-sans text-xs font-semibold">Tribute successfully published on the wall below!</span>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4.5">
              <div className="space-y-1">
                <label className="block font-display text-[9px] uppercase tracking-wider text-navy-500 dark:text-navy-400 font-bold">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Ratan Tata"
                  {...register('name')}
                  className="w-full text-xs p-3 rounded-xl border border-navy-200 dark:border-navy-850 bg-white dark:bg-navy-950 text-navy-950 dark:text-white focus:outline-none focus:border-gold-500"
                />
                {errors.name && <p className="text-red-500 text-[10px]">{errors.name.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="block font-display text-[9px] uppercase tracking-wider text-navy-500 dark:text-navy-400 font-bold">Your Location</label>
                <input
                  type="text"
                  placeholder="e.g. Chennai, India"
                  {...register('location')}
                  className="w-full text-xs p-3 rounded-xl border border-navy-200 dark:border-navy-850 bg-white dark:bg-navy-950 text-navy-950 dark:text-white focus:outline-none focus:border-gold-500"
                />
                {errors.location && <p className="text-red-500 text-[10px]">{errors.location.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="block font-display text-[9px] uppercase tracking-wider text-navy-500 dark:text-navy-400 font-bold">Subject / Core theme</label>
                <input
                  type="text"
                  placeholder="e.g. Decency at Scale"
                  {...register('subject')}
                  className="w-full text-xs p-3 rounded-xl border border-navy-200 dark:border-navy-850 bg-white dark:bg-navy-950 text-navy-950 dark:text-white focus:outline-none focus:border-gold-500"
                />
                {errors.subject && <p className="text-red-500 text-[10px]">{errors.subject.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="block font-display text-[9px] uppercase tracking-wider text-navy-500 dark:text-navy-400 font-bold">Tribute Message</label>
                <textarea
                  rows={4}
                  placeholder="Write your brief memorial thoughts here..."
                  {...register('message')}
                  className="w-full text-xs p-3 rounded-xl border border-navy-200 dark:border-navy-850 bg-white dark:bg-navy-950 text-navy-950 dark:text-white focus:outline-none focus:border-gold-500"
                />
                {errors.message && <p className="text-red-500 text-[10px]">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-xs font-bold uppercase tracking-wider p-3 rounded-xl bg-navy-950 dark:bg-gold-500 text-white dark:text-navy-950 flex items-center justify-center gap-2 cursor-pointer hover:bg-gold-600 transition duration-300 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? "Publishing..." : "Publish Tribute"}</span>
              </button>
            </form>
          </div>

          {/* Right Panel: Live Feed list */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h4 className="font-display text-sm font-bold text-navy-950 dark:text-white uppercase tracking-wider border-b border-navy-100 dark:border-navy-850 pb-2.5 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-gold-500" />
              Live Citizen Feed ({tributes.length})
            </h4>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
              {tributes.map((trib, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl bg-white dark:bg-navy-900/30 border border-navy-100 dark:border-navy-900/60 shadow-xs text-left relative overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-navy-50 dark:border-navy-900/40 pb-2.5 mb-3">
                    <div>
                      <h5 className="font-display text-sm font-bold text-navy-950 dark:text-white">{trib.name}</h5>
                      <p className="font-sans text-[10px] text-navy-400">{trib.location}</p>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gold-500 font-extrabold bg-gold-400/5 border border-gold-400/10 px-2 py-0.5 rounded">
                      {trib.subject}
                    </span>
                  </div>
                  <p className="font-sans text-xs sm:text-xs text-navy-650 dark:text-navy-300 leading-relaxed italic">
                    "{trib.message}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* SECTION 3: BOMBAY HOUSE COORDINATES & DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-navy-100 dark:border-navy-900 pt-16">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs text-gold-500 uppercase tracking-widest font-semibold">TATA CORPORATE REGISTRY</span>
            <h2 className="font-display text-3xl font-light text-navy-950 dark:text-white leading-[1.15]">
              Bombay House: <br />
              <span className="font-editorial italic text-gold-500 dark:text-gold-400">The Spiritual Heart of Fort</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-navy-600 dark:text-navy-450 leading-relaxed font-light">
              Designed by standard Edwardian architects in 1924, Bombay House stands in the Fort heritage zone of Mumbai. More than a business office, it served as Ratan Tata's primary administrative desk for over three decades. This structure represents JRD and Ratan's legacy of leading multi-billion mergers with an emphasis on corporate restraint and national solidarity.
            </p>
            <div className="space-y-2">
              <span className="font-display text-xs font-semibold text-navy-950 dark:text-white uppercase tracking-wider block">Postal Desk Coordinates:</span>
              <p className="font-sans text-xs text-navy-500">
                Bombay House, 24, Homi Mody Street, Fort, Mumbai – 400001, Maharashtra, India.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[#faf7f2] dark:bg-navy-900/35 border border-gold-300/15 text-left space-y-4">
              <h4 className="font-display text-sm font-bold text-navy-950 dark:text-white">Tribute Team Coordination</h4>
              <p className="font-sans text-xs text-navy-600 dark:text-navy-450">
                For corrections, submitting archival footage, transcripts of Ratan Tate's Cornell or Harvard keynotes, please coordinate with our editorial team.
              </p>
              <div className="flex items-center gap-2 text-gold-600 dark:text-gold-400 text-xs font-mono font-bold">
                <Mail className="w-4 h-4" />
                <span>tribute@ratantatabiography.org</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: INTERACTIVE STYLIZED MAP */}
        <div className="py-16 border-t border-navy-100 dark:border-navy-900 mb-20 text-center">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
            <span className="font-mono text-xs text-gold-500 uppercase tracking-widest font-semibold">GEOGRAPHIC SEED PIN</span>
            <h3 className="font-display text-2xl font-light text-navy-950 dark:text-white">Fort Heritage Location Map</h3>
          </div>

          <div className="relative rounded-2xl border border-navy-150 dark:border-navy-900 h-64 bg-navy-950 max-w-4xl mx-auto overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_28px]" />
            <span className="absolute w-32 h-32 rounded-full border border-gold-500/20 bg-gold-500/5 animate-pulse" />
            <span className="absolute w-16 h-16 rounded-full border border-gold-500/40 bg-gold-500/10" />
            <div className="absolute w-4 h-4 rounded-full bg-gold-400 border-2 border-white dark:border-navy-950 shadow-md flex items-center justify-center animate-bounce z-10">
              <span className="w-2 h-2 rounded-full bg-navy-950" />
            </div>

            <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-navy-900/90 rounded px-2.5 py-1 border border-navy-800">
              <Navigation className="w-3.5 h-3.5 text-gold-400 rotate-45" />
              <span className="font-mono text-[9px] text-white tracking-widest uppercase font-bold">Bombay House Seat</span>
            </div>

            <div className="absolute top-4 right-4 bg-navy-900/90 rounded px-2.5 py-1 border border-navy-800">
              <span className="font-mono text-[9px] text-navy-400">18.9324° N, 72.8344° E</span>
            </div>
          </div>
        </div>

        {/* SECTION 5: GLOBAL TRUSTS REGISTRY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 border-t border-navy-100 dark:border-navy-900 pt-16">
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900/30 border border-navy-100 dark:border-navy-850 text-left">
              <Landmark className="w-10 h-10 text-gold-500 mb-4" />
              <h4 className="font-display text-base font-bold text-navy-950 dark:text-white mb-2">Sir Ratan Tata Trust</h4>
              <p className="font-sans text-xs text-navy-600 dark:text-navy-400 leading-relaxed font-light">
                Administers grants for diagnostics cancer infrastructure, primary digital school blocks, water well installations, and fellowships.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4 text-left">
            <span className="font-mono text-xs text-navy-400 uppercase tracking-widest font-semibold">TATA TRUSTS PORTAL</span>
            <h3 className="font-display text-2xl font-light text-navy-950 dark:text-white">Philanthropic Coordination</h3>
            <p className="font-sans text-xs sm:text-sm text-navy-600 dark:text-navy-450 leading-relaxed font-light">
              Under Ratan Tata's strict guidance, the trusts operated with complete fiscal efficiency. To request scholarships, fellowships, cancer care diagnostic subsidies, or to coordinate with Sir Dorabji Trusts, citizens are advised to reach out through official institutional registries directly inside Bombay House offices in Fort, Mumbai.
            </p>
          </div>
        </div>

        {/* SECTION 6: PRESS OFFICE DESK */}
        <div className="border-t border-navy-100 dark:border-navy-900 pt-16 mb-12">
          <div className="p-8 sm:p-10 rounded-2xl bg-gold-50/40 dark:bg-navy-900/40 border border-gold-300/10 max-w-4xl mx-auto text-left relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h4 className="font-display text-base font-bold text-navy-950 dark:text-white flex items-center gap-2">
                <Megaphone className="text-gold-500 w-5 h-5" />
                Official Media Relations
              </h4>
              <p className="font-sans text-xs text-navy-700 dark:text-navy-300 leading-relaxed font-light max-w-xl">
                Access historic press records, press releases regarding acquisitions (Tetley, Corus, JLR), or memorial photographs authorized by Tata Sons' media relations desk.
              </p>
            </div>
            <span className="font-mono text-xs text-gold-500 font-bold bg-gold-500/5 px-3 py-1.5 rounded border border-gold-500/15">
              Press Desk Active
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
