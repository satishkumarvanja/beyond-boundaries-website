import React from 'react';
import { ArrowRight, CheckCircle2, Globe2, Compass, Award, ShieldCheck, Sparkles } from 'lucide-react';

export default function DesignSystemShowcase() {
  return (
    <div className="min-h-screen bg-offwhite py-16 px-6 lg:px-12 selection:bg-gold/20 selection:text-navy">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header / Intro */}
        <header className="border-b border-navy/10 pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/30 text-gold-dark text-xs font-semibold tracking-widest-editorial uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Stage 1: Design System & Visual Identity
          </div>
          <h1 className="font-serif text-4xl lg:text-5xl text-navy tracking-tight leading-tight">
            Overseas Higher Education Consultancy
          </h1>
          <p className="mt-3 text-base lg:text-lg text-charcoal-muted max-w-2xl font-light">
            Refined editorial visual direction crafted for trust, academic prestige, and international education opportunities.
          </p>
        </header>

        {/* 1. Color Palette */}
        <section className="space-y-6">
          <div>
            <span className="editorial-section-tag">01. Colour System</span>
            <h2 className="font-serif text-2xl lg:text-3xl text-navy">Distinguished & Restrained Palette</h2>
            <p className="text-sm text-charcoal-muted mt-1">Deep institutional navy, tactile off-white, crisp white, and muted gold accents.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-navy p-5 text-white flex flex-col justify-between h-40 border border-navy/20 shadow-editorial">
              <div>
                <span className="text-xs uppercase tracking-widest-editorial text-navy-200 block">Primary Brand</span>
                <span className="font-serif text-xl block mt-1">Deep Navy</span>
              </div>
              <span className="text-xs font-mono text-navy-300">#10233F</span>
            </div>

            <div className="bg-offwhite p-5 text-navy flex flex-col justify-between h-40 border border-navy/15 shadow-editorial">
              <div>
                <span className="text-xs uppercase tracking-widest-editorial text-charcoal-muted block">Canvas Ground</span>
                <span className="font-serif text-xl block mt-1">Warm Off-White</span>
              </div>
              <span className="text-xs font-mono text-charcoal-light">#F7F6F2</span>
            </div>

            <div className="bg-white p-5 text-navy flex flex-col justify-between h-40 border border-navy/15 shadow-editorial">
              <div>
                <span className="text-xs uppercase tracking-widest-editorial text-charcoal-muted block">Foreground Surface</span>
                <span className="font-serif text-xl block mt-1">Pure White</span>
              </div>
              <span className="text-xs font-mono text-charcoal-light">#FFFFFF</span>
            </div>

            <div className="bg-gold p-5 text-navy flex flex-col justify-between h-40 border border-gold-dark/20 shadow-editorial">
              <div>
                <span className="text-xs uppercase tracking-widest-editorial text-navy/70 block">Restrained Accent</span>
                <span className="font-serif text-xl block mt-1">Muted Gold</span>
              </div>
              <span className="text-xs font-mono text-navy/80">#C7A66A</span>
            </div>

            <div className="bg-charcoal p-5 text-white flex flex-col justify-between h-40 border border-charcoal/20 shadow-editorial">
              <div>
                <span className="text-xs uppercase tracking-widest-editorial text-charcoal-subtle block">Typography</span>
                <span className="font-serif text-xl block mt-1">Charcoal</span>
              </div>
              <span className="text-xs font-mono text-charcoal-subtle">#252A32</span>
            </div>
          </div>
        </section>

        {/* 2. Typography Hierarchy */}
        <section className="space-y-6">
          <div>
            <span className="editorial-section-tag">02. Typographic Scale</span>
            <h2 className="font-serif text-2xl lg:text-3xl text-navy">Serif Editorial Headings & High-Legibility Sans</h2>
            <p className="text-sm text-charcoal-muted mt-1">DM Serif Display combined with Inter for clear hierarchy and legibility.</p>
          </div>

          <div className="bg-white border border-navy/10 p-8 lg:p-12 space-y-8 shadow-editorial">
            <div className="border-b border-navy/10 pb-6">
              <span className="text-xs font-mono text-gold-dark block mb-2">Display Heading 1 (Serif 52px / 1.1)</span>
              <p className="font-serif text-4xl lg:text-5xl text-navy leading-editorial-tight tracking-tight">
                Your Global Education Journey Starts Here.
              </p>
            </div>

            <div className="border-b border-navy/10 pb-6">
              <span className="text-xs font-mono text-gold-dark block mb-2">Editorial Heading 2 (Serif 34px / 1.2)</span>
              <p className="font-serif text-2xl lg:text-3xl text-navy leading-editorial-snug">
                Prestigious Universities Across the UK, Europe, & North America
              </p>
            </div>

            <div className="border-b border-navy/10 pb-6">
              <span className="text-xs font-mono text-gold-dark block mb-2">Section Heading 3 (Serif 24px)</span>
              <p className="font-serif text-xl lg:text-2xl text-navy">
                Transparent Guidance Grounded in Academic Integrity
              </p>
            </div>

            <div className="border-b border-navy/10 pb-6">
              <span className="text-xs font-mono text-gold-dark block mb-2">Body Lead Paragraph (Sans 17px / 1.6)</span>
              <p className="font-sans text-base lg:text-lg text-charcoal leading-relaxed max-w-3xl">
                We advise and support Indian students through strategic university shortlisting, comprehensive application curation, documentation vetting, and official pre-departure orientation.
              </p>
            </div>

            <div>
              <span className="text-xs font-mono text-gold-dark block mb-2">Eyebrow & Label System (Sans 12px uppercase / 0.14em tracking)</span>
              <div className="flex flex-wrap items-center gap-4">
                <span className="eyebrow-badge">
                  <Compass className="w-3.5 h-3.5 text-gold-dark" /> Academic Advisory
                </span>
                <span className="text-xs font-semibold tracking-widest-editorial uppercase text-navy border-b border-navy pb-0.5">
                  Explore Destinations
                </span>
                <span className="text-xs font-mono text-charcoal-muted">
                  [Verified Partner Demonstration Data]
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Action Buttons & Interactive Micro-Elements */}
        <section className="space-y-6">
          <div>
            <span className="editorial-section-tag">03. Interactive Components</span>
            <h2 className="font-serif text-2xl lg:text-3xl text-navy">Refined Buttons & Subtle Controls</h2>
            <p className="text-sm text-charcoal-muted mt-1">Understated, confident tactile elements without exaggerated bubbly radius or neon gradients.</p>
          </div>

          <div className="bg-white border border-navy/10 p-8 lg:p-12 shadow-editorial">
            <div className="flex flex-wrap items-center gap-4">
              <button className="btn-primary group">
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button className="btn-gold group">
                <span>Explore Destinations</span>
                <Globe2 className="w-4 h-4" />
              </button>

              <button className="btn-secondary">
                <span>Download Prospectus</span>
              </button>

              <button className="btn-ghost-gold group">
                <span className="font-medium">Discover University Partners</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-navy/10 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-offwhite/50 border border-navy/10">
                <span className="text-xs text-charcoal-muted block mb-1">Input Field State</span>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  className="input-editorial"
                  readOnly
                  value="Sample Student Input"
                />
              </div>

              <div className="p-4 bg-offwhite/50 border border-navy/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-charcoal-muted block">Status Indicator</span>
                  <span className="text-sm font-medium text-navy flex items-center gap-1.5 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark" /> Verified Application
                  </span>
                </div>
              </div>

              <div className="p-4 bg-offwhite/50 border border-navy/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-charcoal-muted block">Ethical Compliance</span>
                  <span className="text-sm font-medium text-navy flex items-center gap-1.5 mt-1">
                    <ShieldCheck className="w-4 h-4 text-navy" /> No False Guarantees
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Editorial Layout Composition Preview */}
        <section className="space-y-6">
          <div>
            <span className="editorial-section-tag">04. Layout Sample</span>
            <h2 className="font-serif text-2xl lg:text-3xl text-navy">Asymmetric Editorial Structure</h2>
            <p className="text-sm text-charcoal-muted mt-1">Generous breathing room, authentic tone of voice, restrained elevation.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Visual & Feature Highlight */}
            <div className="lg:col-span-7 bg-navy text-white p-8 lg:p-12 flex flex-col justify-between border border-navy/30 relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <span className="eyebrow-badge bg-gold/15 text-gold border-gold/30">
                  <Award className="w-3.5 h-3.5" /> High Standards of Counsel
                </span>
                <h3 className="font-serif text-3xl lg:text-4xl leading-tight">
                  "Education is the most significant international investment of a lifetime."
                </h3>
                <p className="text-navy-100 text-sm lg:text-base font-light leading-relaxed max-w-xl">
                  We reject mass-scale template processing. Every candidate receives personalized evaluation aligning academic records, career ambitions, and financial realities with institutions of genuine distinction.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center font-serif text-gold font-bold">
                    B
                  </div>
                  <div>
                    <span className="text-sm font-medium block text-white">Beyond Boundaries Advisory</span>
                    <span className="text-xs text-navy-200">New Delhi · Mumbai · Bengaluru</span>
                  </div>
                </div>
                <span className="text-xs text-gold font-mono tracking-widest-editorial uppercase">EST. 2014</span>
              </div>
            </div>

            {/* Right Column: Trust Principles */}
            <div className="lg:col-span-5 bg-white border border-navy/10 p-8 lg:p-10 flex flex-col justify-between shadow-editorial">
              <div className="space-y-6">
                <span className="editorial-section-tag">Our Ethical Pledge</span>
                <h4 className="font-serif text-2xl text-navy">Transparency Over Hype</h4>
                
                <ul className="space-y-4 text-sm text-charcoal">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 shrink-0"></span>
                    <span>No unverified claims or guaranteed admission promises.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 shrink-0"></span>
                    <span>Direct, verified university relationships with transparent fee structures.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-dark mt-2 shrink-0"></span>
                    <span>Authorized visa guidance abiding by official immigration regulatory guidelines.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-navy/10">
                <button className="text-sm font-semibold text-navy hover:text-gold-dark transition-colors inline-flex items-center gap-2">
                  <span>Learn about our student charter</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
