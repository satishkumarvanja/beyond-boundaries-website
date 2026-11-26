import React, { useState } from 'react';
import { processSteps } from '../data/process';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export default function ProcessTimeline({ onOpenConsultation }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="py-24 bg-offwhite border-b border-navy/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Structured Roadmap</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              The Seven Stages of Your Global Application
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              We de-risk the international admissions process by organizing your journey into methodical, transparent milestones from day one through arrival on campus.
            </p>
          </div>

          <div className="text-xs font-semibold uppercase tracking-widest-editorial text-navy border-b border-navy pb-1">
            End-to-End Methodology
          </div>
        </div>

        {/* Process Stepper Bar (Horizontal selector for Desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {processSteps.map((step, idx) => (
            <button
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`p-4 text-left border transition-all duration-200 flex flex-col justify-between ${
                activeStep === idx
                  ? 'bg-navy text-white border-navy shadow-editorial'
                  : 'bg-white text-charcoal border-navy/15 hover:border-gold/50'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-2">
                <span className={`text-xs font-mono font-bold ${activeStep === idx ? 'text-gold' : 'text-charcoal-muted'}`}>
                  {step.step}
                </span>
                {idx < activeStep && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark" />
                )}
              </div>
              <span className="text-xs font-medium line-clamp-2">
                {step.title}
              </span>
            </button>
          ))}
        </div>

        {/* Active Stage Detailed Spotlight */}
        <div className="bg-white border border-navy/15 p-8 lg:p-12 shadow-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-gold/20 text-gold-dark font-serif text-lg font-bold flex items-center justify-center border border-gold/40">
                  {processSteps[activeStep].step}
                </span>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest-editorial text-gold-dark block">
                    Milestone {processSteps[activeStep].step} of 07
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-navy">
                    {processSteps[activeStep].title}
                  </h3>
                </div>
              </div>

              <p className="text-base text-charcoal leading-relaxed max-w-2xl">
                {processSteps[activeStep].summary}
              </p>

              <div className="p-4 bg-offwhite border border-navy/10 flex items-center gap-3 text-xs sm:text-sm text-navy font-medium">
                <Sparkles className="w-4 h-4 text-gold-dark shrink-0" />
                <span>Core Objective: {processSteps[activeStep].keyAction}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center space-y-4 lg:border-l lg:border-navy/10 lg:pl-8">
              <span className="text-xs text-charcoal-muted uppercase tracking-wider block">
                Next Stage:
              </span>
              <p className="font-serif text-lg text-navy">
                {processSteps[(activeStep + 1) % processSteps.length].title}
              </p>
              
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % processSteps.length)}
                  className="btn-primary text-xs uppercase tracking-wider flex items-center gap-2"
                >
                  <span>Next Milestone</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onOpenConsultation}
                  className="btn-secondary text-xs uppercase tracking-wider"
                >
                  Start at Step 1
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Complete Vertical Timeline for Mobile & Scannability */}
        <div className="space-y-4 pt-6">
          <span className="text-xs font-semibold uppercase tracking-widest-editorial text-navy block">
            Chronological Pathway Overview
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((s, i) => (
              <div
                key={s.step}
                className="p-6 bg-white border border-navy/10 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-gold-dark px-2 py-0.5 bg-gold/10">
                      STEP {s.step}
                    </span>
                    <span className="text-[11px] text-charcoal-muted uppercase tracking-wider">
                      Phase {i < 3 ? 'Diagnostic' : i < 5 ? 'Admissions' : 'Visa & Travel'}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg text-navy">{s.title}</h4>
                  <p className="text-xs text-charcoal leading-relaxed">{s.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
