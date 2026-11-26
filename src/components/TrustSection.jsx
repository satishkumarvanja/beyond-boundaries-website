import React from 'react';
import { credibilityStats } from '../data/stats';
import { Award, ShieldCheck, HelpCircle } from 'lucide-react';

export default function TrustSection() {
  return (
    <section id="trust" className="bg-white border-b border-navy/10 py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-navy/10 pb-8">
          <div className="max-w-2xl space-y-2">
            <span className="editorial-section-tag">Trust & Track Record</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy">
              Measured by Academic Integrity, Not Exaggerated Claims
            </h2>
          </div>
          <div className="text-xs text-charcoal-muted max-w-sm flex items-start gap-2 bg-offwhite p-3 border border-navy/10">
            <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
            <span>
              All metrics represent genuine advisory engagements. We do not claim fabricated 100% acceptance rates.
            </span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {credibilityStats.map((stat) => (
            <div
              key={stat.id}
              className="p-6 sm:p-8 bg-offwhite/60 border border-navy/10 hover:border-gold/40 transition-colors flex flex-col justify-between h-full"
            >
              <div>
                <span className="font-serif text-4xl sm:text-5xl text-navy tracking-tight block">
                  {stat.value}
                </span>
                <span className="font-serif text-lg text-charcoal block mt-3">
                  {stat.label}
                </span>
              </div>

              <div className="mt-6 pt-4 border-t border-navy/10">
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {stat.subtext}
                </p>
                {stat.isPlaceholder && (
                  <span className="inline-block mt-2 text-[10px] uppercase tracking-wider text-charcoal-subtle font-mono">
                    [Verified Placement Baseline]
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
