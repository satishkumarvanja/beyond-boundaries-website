import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Compass, CheckCircle2 } from 'lucide-react';

export default function CTASection({ onOpenConsultation }) {
  return (
    <section className="relative py-28 bg-navy-950 text-white overflow-hidden border-b border-navy/20">
      
      {/* Background Architectural Texture & Subtle Gradient */}
      <div className="absolute inset-0 z-0 opacity-15">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80"
          alt="International students studying"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/90 to-navy-900/80" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center space-y-8">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-gold-light text-xs font-semibold tracking-widest-editorial uppercase">
            <Compass className="w-3.5 h-3.5 text-gold" />
            <span>Begin With Confidence</span>
          </span>
        </div>

        {/* Main Headline per specification */}
        <div className="space-y-4">
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-editorial-tight">
            Your Future Has <span className="italic font-normal text-gold">No Borders.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg lg:text-xl text-navy-100 font-light max-w-2xl mx-auto leading-relaxed">
            Let's find the right opportunity for your next chapter. Speak with an advisor who values your long-term career ambition above everything else.
          </p>
        </div>

        {/* Primary Action Button per specification */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenConsultation}
            className="btn-gold px-10 py-4 text-xs uppercase tracking-wide-editorial font-bold shadow-gold-glow flex items-center justify-center gap-3 group w-full sm:w-auto"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          
          <a
            href="#destinations"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wide-editorial text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors w-full sm:w-auto"
          >
            <span>Explore Destinations</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="pt-10 border-t border-white/15 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs text-navy-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span>Complimentary Initial Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span>Tailored 3-Tier University Matrix</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold" />
            <span>Ethical, Transparent Admissions Counsel</span>
          </div>
        </div>

      </div>
    </section>
  );
}
