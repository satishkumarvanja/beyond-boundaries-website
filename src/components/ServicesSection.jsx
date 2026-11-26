import React, { useState } from 'react';
import { servicesData } from '../data/services';
import {
  UserCheck,
  GraduationCap,
  FileText,
  BookOpen,
  ShieldCheck,
  Compass,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const iconMap = {
  UserCheck: UserCheck,
  GraduationCap: GraduationCap,
  FileText: FileText,
  BookOpen: BookOpen,
  ShieldCheck: ShieldCheck,
  Compass: Compass,
};

export default function ServicesSection({ onOpenConsultation }) {
  const [activeService, setActiveService] = useState(servicesData[0]);

  return (
    <section id="services" className="py-24 bg-white border-b border-navy/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Advisory Philosophy & Services</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              Why Discerning Students Choose Beyond Boundaries
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              We operate as strategic academic mentors rather than transactional sales agents. Every recommendation is built around your individual merits and aspirations.
            </p>
          </div>

          <div className="p-4 bg-offwhite border border-navy/10 max-w-md">
            <span className="text-xs font-semibold text-navy flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-dark" /> The Beyond Boundaries Ethical Compact
            </span>
            <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
              We never fabricate credentials, offer fake guarantees, or steer students toward unaccredited colleges for commercial commissions.
            </p>
          </div>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon] || Compass;
            return (
              <div
                key={service.id}
                className="p-8 bg-offwhite/50 border border-navy/10 hover:border-gold/50 hover:bg-white transition-all duration-300 flex flex-col justify-between group shadow-editorial"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-none bg-navy text-gold flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-charcoal-subtle">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-widest-editorial text-gold-dark block">
                      {service.eyebrow}
                    </span>
                    <h3 className="font-serif text-2xl text-navy group-hover:text-gold-dark transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal leading-relaxed pt-1">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-navy/10 space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-charcoal-muted font-semibold block mb-2">
                    Key Advisory Deliverables:
                  </span>
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-navy font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Consultation Prompt Banner */}
        <div className="p-8 lg:p-12 bg-navy text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <span className="eyebrow-badge bg-gold/15 text-gold border-gold/30">
              Personalized Guidance
            </span>
            <h3 className="font-serif text-2xl lg:text-3xl text-white">
              Not Sure Which Path Best Aligns With Your Goals?
            </h3>
            <p className="text-sm text-navy-100 font-light leading-relaxed">
              Schedule a comprehensive diagnostic consultation with our senior advisory team to evaluate your academic profile and receive unbiased recommendations.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="btn-gold shrink-0 px-8 py-4 text-xs uppercase tracking-wide-editorial font-bold shadow-gold-glow flex items-center gap-2 group"
          >
            <span>Request Profile Evaluation</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
