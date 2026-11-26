import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { destinations } from '../data/destinations';
import { ArrowRight, Compass, Clock, GraduationCap, CheckCircle } from 'lucide-react';

export default function DestinationSection({ onSelectDestination }) {
  const [activeTab, setActiveTab] = useState(destinations[0].id);

  const activeDestination = destinations.find((d) => d.id === activeTab) || destinations[0];

  return (
    <section id="destinations" className="py-24 bg-offwhite px-6 lg:px-12 border-b border-navy/10">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Heading & Introduction */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Global Horizons</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              Premier Higher Education Destinations
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              Every country presents a distinct academic structure, post-study work framework, and industry ecosystem. Explore the world's most sought-after higher education landscapes.
            </p>
          </div>

          {/* Destination Quick Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {destinations.map((d) => (
              <button
                key={d.id}
                onClick={() => setActiveTab(d.id)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-2 border ${
                  activeTab === d.id
                    ? 'bg-navy text-white border-navy shadow-editorial'
                    : 'bg-white text-charcoal border-navy/15 hover:border-navy/40 hover:bg-white/80'
                }`}
              >
                <span>{d.flag}</span>
                <span>{d.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Editorial Destination Spotlight */}
        <div className="bg-white border border-navy/15 shadow-editorial overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Image Column with Zoom effect */}
            <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[500px] overflow-hidden group">
              <img
                src={activeDestination.image}
                alt={`${activeDestination.name} university campus`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent lg:hidden" />
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/90 backdrop-blur-md text-navy text-xs font-semibold tracking-wider uppercase border border-navy/10">
                  <span className="text-lg">{activeDestination.flag}</span> {activeDestination.name}
                </span>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-white space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest-editorial text-gold-dark font-semibold block">
                    Institutional Distinction
                  </span>
                  <h3 className="font-serif text-3xl text-navy">
                    {activeDestination.tagline}
                  </h3>
                  <p className="text-sm text-charcoal leading-relaxed pt-2">
                    {activeDestination.description}
                  </p>
                </div>

                {/* Popular Disciplines */}
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal block mb-3">
                    High-Demand Study Disciplines
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeDestination.popularCourses.map((course, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-offwhite text-navy px-3 py-1.5 border border-navy/10"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Facts Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-navy/10 text-xs">
                  <div>
                    <span className="text-charcoal-muted block">Post-Study Work:</span>
                    <span className="font-semibold text-navy mt-0.5 block">
                      {activeDestination.postStudyWork}
                    </span>
                  </div>
                  <div>
                    <span className="text-charcoal-muted block">Tuition Guide:</span>
                    <span className="font-semibold text-navy mt-0.5 block">
                      {activeDestination.averageCost}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-navy/10">
                <button
                  onClick={() => onSelectDestination && onSelectDestination(activeDestination)}
                  className="btn-primary w-full group flex items-center justify-center gap-2"
                >
                  <span>Explore {activeDestination.name} Admissions</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Secondary Asymmetric Editorial Grid for All Destinations */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest-editorial text-navy">
              Comprehensive Destination Directory
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                id={`destination-${dest.id}`}
                className="bg-white border border-navy/15 flex flex-col justify-between group hover:border-gold/50 transition-all duration-300 shadow-editorial"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 text-xs font-semibold text-navy flex items-center gap-2 border border-navy/10">
                      <span>{dest.flag}</span>
                      <span>{dest.name}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h4 className="font-serif text-2xl text-navy group-hover:text-gold-dark transition-colors">
                      {dest.name}
                    </h4>
                    <p className="text-xs text-charcoal leading-relaxed line-clamp-3">
                      {dest.description}
                    </p>

                    <div className="pt-3 border-t border-navy/10">
                      <span className="text-[11px] text-charcoal-muted uppercase tracking-wider block mb-1">
                        Top Institutions:
                      </span>
                      <p className="text-xs text-navy font-medium line-clamp-1">
                        {dest.topUniversities.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => {
                      setActiveTab(dest.id);
                      window.scrollTo({ top: document.getElementById('destinations').offsetTop - 60, behavior: 'smooth' });
                    }}
                    className="btn-secondary w-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>View Focus Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
