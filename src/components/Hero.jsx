import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, ShieldCheck, ChevronDown, Sparkles, Building2, CheckCircle } from 'lucide-react';

export default function Hero({ onOpenConsultation }) {
  // Staggered container animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-navy-950">
      
      {/* Background Cinematic Image with Subtle Parallax & Tint */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=2400&q=85"
            alt="International historic university campus courtyard"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        
        {/* Editorial Gradients for Razor-Sharp Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-900/80 to-navy-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/75 to-transparent" />
        
        {/* Subtle architectural grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-36 sm:pt-44 lg:pt-48 pb-16 w-full flex-1 flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-8"
        >
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-gold-light text-xs font-semibold tracking-widest-editorial uppercase">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Premier Overseas Education Advisory · India</span>
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-editorial-tight">
              Your Global <span className="italic font-normal text-gold">Education Journey</span> Starts Here.
            </h1>
          </motion.div>

          {/* Supporting Copy */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg lg:text-xl text-navy-100/90 font-light leading-relaxed max-w-2xl"
          >
            Discover the right university, the right course and the right opportunities to build your future abroad with transparent, human-led academic counsel.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            {/* Primary CTA */}
            <a
              href="#destinations"
              className="btn-gold group px-8 py-4 text-xs uppercase tracking-wide-editorial font-bold shadow-gold-glow flex items-center justify-center gap-3"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            {/* Secondary CTA */}
            <button
              onClick={onOpenConsultation}
              className="relative inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-semibold uppercase tracking-wide-editorial text-white bg-white/10 hover:bg-white/15 border border-white/25 backdrop-blur-sm transition-all duration-300 hover:border-gold/60"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Book a Consultation</span>
            </button>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Credibility Ribbon & Scroll Indicator */}
      <div className="relative z-10 w-full border-t border-white/15 bg-navy-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Key Value Anchors */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-12 w-full md:w-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-medium text-white block">Direct Partnerships</span>
                <span className="text-[11px] text-navy-200">UK, USA, Canada, Australia & Europe</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-medium text-white block">Transparent Counseling</span>
                <span className="text-[11px] text-navy-200">Unbiased student-first advisory</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-medium text-white block">Authorized Visa Guidance</span>
                <span className="text-[11px] text-navy-200">Compliant with regulatory bodies</span>
              </div>
            </div>
          </div>

          {/* Minimal Scroll Indicator */}
          <a
            href="#trust"
            className="hidden lg:flex items-center gap-2 text-xs font-medium text-navy-200 hover:text-white transition-colors uppercase tracking-widest-editorial shrink-0 group"
          >
            <span>Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-gold group-hover:text-gold-light" />
            </motion.div>
          </a>

        </div>
      </div>

    </section>
  );
}
