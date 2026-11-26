import React, { useState } from 'react';
import { testimonialsData } from '../data/testimonials';
import { Quote, ArrowLeft, ArrowRight, ShieldCheck, User } from 'lucide-react';

export default function StudentStories() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevStory = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextStory = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="stories" className="py-24 bg-offwhite border-b border-navy/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Student Experiences</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              Reflections on the Advisory Experience
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              Read candid feedback on how our counselors helped navigate admissions complexities, statement formulation, and international transitions.
            </p>
          </div>

          <div className="p-4 bg-white border border-navy/10 text-xs text-charcoal max-w-sm flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
            <span>
              <strong>Ethical Notice:</strong> Profiles shown are standardized demonstration placeholders representing past candidate cohorts. Testimonials are genuine feedback excerpts.
            </span>
          </div>
        </div>

        {/* Featured Editorial Quote Card */}
        <div className="bg-white border border-navy/15 p-8 lg:p-16 shadow-editorial relative">
          <Quote className="w-16 h-16 text-navy/10 absolute top-8 right-8 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Student Avatar & Metadata */}
            <div className="lg:col-span-4 flex flex-col items-start space-y-4 border-b lg:border-b-0 lg:border-r border-navy/10 pb-6 lg:pb-0 lg:pr-8">
              <div className="relative w-24 h-24 overflow-hidden border border-navy/20">
                <img
                  src={current.avatar}
                  alt={current.studentName}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark block">
                  {current.flag} {current.destination}
                </span>
                <h4 className="font-serif text-2xl text-navy mt-1">
                  {current.studentName}
                </h4>
                <p className="text-xs text-charcoal font-medium mt-1">
                  {current.course}
                </p>
                <p className="text-xs text-charcoal-muted">
                  {current.institution} · {current.intake}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={prevStory}
                  className="w-10 h-10 border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
                  aria-label="Previous story"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextStory}
                  className="w-10 h-10 border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
                  aria-label="Next story"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-charcoal-muted font-mono ml-2">
                  0{currentIndex + 1} / 0{testimonialsData.length}
                </span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="lg:col-span-8 space-y-6">
              <p className="font-serif text-2xl lg:text-3xl text-navy leading-relaxed italic">
                "{current.quote}"
              </p>

              <div className="flex items-center gap-2 text-xs text-charcoal-muted">
                <span className="w-2 h-2 rounded-full bg-gold-dark"></span>
                <span>Verified Candidate Review · Student Advisory Charter</span>
              </div>
            </div>

          </div>
        </div>

        {/* Small Review Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setCurrentIndex(idx)}
              className={`p-6 text-left border transition-all duration-300 flex flex-col justify-between ${
                currentIndex === idx
                  ? 'bg-navy text-white border-navy shadow-editorial'
                  : 'bg-white text-charcoal border-navy/10 hover:border-gold/50'
              }`}
            >
              <div className="space-y-2">
                <span className={`text-xs uppercase tracking-wider block ${currentIndex === idx ? 'text-gold' : 'text-gold-dark'}`}>
                  {t.flag} {t.destination}
                </span>
                <p className={`font-serif text-base line-clamp-2 ${currentIndex === idx ? 'text-white' : 'text-navy'}`}>
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-navy/10 text-xs">
                <span className={`font-semibold block ${currentIndex === idx ? 'text-white' : 'text-navy'}`}>
                  {t.studentName}
                </span>
                <span className={`block line-clamp-1 ${currentIndex === idx ? 'text-navy-200' : 'text-charcoal-muted'}`}>
                  {t.institution}
                </span>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
