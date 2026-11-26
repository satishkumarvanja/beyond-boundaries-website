import React, { useState, useMemo } from 'react';
import { universitiesData } from '../data/universities';
import { Search, Filter, GraduationCap, MapPin, Award, ArrowRight, Info } from 'lucide-react';

export default function UniversitySection({ onOpenConsultation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');

  const countries = ['All', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Europe'];
  const levels = ['All', 'Undergraduate', 'Postgraduate', 'Doctorate'];
  const subjects = [
    'All',
    'Computer Science & AI',
    'Business & Finance',
    'Engineering',
    'Health & Life Sciences',
    'Law & Humanities',
  ];

  const filteredUniversities = useMemo(() => {
    return universitiesData.filter((uni) => {
      const matchesSearch =
        uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        uni.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCountry = selectedCountry === 'All' || uni.country === selectedCountry;
      const matchesLevel = selectedLevel === 'All' || uni.levels.includes(selectedLevel);
      const matchesSubject = selectedSubject === 'All' || uni.popularSubjects.includes(selectedSubject);

      return matchesSearch && matchesCountry && matchesLevel && matchesSubject;
    });
  }, [searchQuery, selectedCountry, selectedLevel, selectedSubject]);

  return (
    <section id="universities" className="py-24 bg-white border-b border-navy/10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-navy/10 pb-10">
          <div className="max-w-2xl space-y-3">
            <span className="editorial-section-tag">Institutional Discovery</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy leading-editorial-tight">
              Explore Global University Partners
            </h2>
            <p className="text-charcoal-muted text-base leading-relaxed">
              Search and filter across world-leading universities by destination country, academic level, and study discipline.
            </p>
          </div>

          {/* Compliance & Demonstration Notice */}
          <div className="p-4 bg-offwhite border border-navy/15 text-xs text-charcoal max-w-md flex items-start gap-2.5">
            <Info className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
            <span>
              <strong>Demonstration Content:</strong> Institution names and details shown are representative examples for demonstration. Official representation agreements are verified prior to formal application routing.
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-offwhite border border-navy/15 p-6 lg:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Search Institution
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="e.g. Oxford, Toronto..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-editorial pl-10"
                />
              </div>
            </div>

            {/* Country Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Destination
              </label>
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="input-editorial"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Study Level Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Study Level
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="input-editorial"
              >
                {levels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject Area Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Subject Area
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="input-editorial"
              >
                {subjects.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Active Filter Badges & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-navy/10 text-xs">
            <span className="text-charcoal-muted">
              Showing <strong>{filteredUniversities.length}</strong> institutions matching your parameters
            </span>

            {(selectedCountry !== 'All' || selectedLevel !== 'All' || selectedSubject !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCountry('All');
                  setSelectedLevel('All');
                  setSelectedSubject('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-navy hover:text-gold-dark uppercase tracking-wider underline"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* University Cards Grid */}
        {filteredUniversities.length === 0 ? (
          <div className="p-12 text-center bg-offwhite border border-navy/10 space-y-4">
            <GraduationCap className="w-10 h-10 mx-auto text-charcoal-muted" />
            <h4 className="font-serif text-xl text-navy">No Universities Match Your Filters</h4>
            <p className="text-sm text-charcoal-muted">Try resetting one of your selected discipline or location filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredUniversities.map((uni) => (
              <div
                key={uni.id}
                className="bg-white border border-navy/15 flex flex-col justify-between group hover:border-gold/50 transition-all duration-300 shadow-editorial"
              >
                <div>
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={uni.image}
                      alt={uni.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy flex items-center gap-1 border border-navy/10">
                      <MapPin className="w-3 h-3 text-gold-dark" />
                      <span>{uni.country}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-gold-dark uppercase tracking-wider block">
                        {uni.ranking}
                      </span>
                      <h4 className="font-serif text-xl text-navy group-hover:text-gold-dark transition-colors line-clamp-1">
                        {uni.name}
                      </h4>
                      <p className="text-xs text-charcoal-muted">{uni.city}</p>
                    </div>

                    <div className="pt-2 border-t border-navy/10 space-y-1 text-xs">
                      <div className="flex items-center justify-between text-charcoal">
                        <span className="text-charcoal-muted">Tuition:</span>
                        <span className="font-medium text-navy">{uni.tuitionRange}</span>
                      </div>
                      <div className="flex items-center justify-between text-charcoal">
                        <span className="text-charcoal-muted">Selectivity:</span>
                        <span className="font-medium text-gold-dark">{uni.acceptanceNote}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <span className="text-[10px] text-charcoal-muted uppercase tracking-wider block mb-1">
                        Featured Fields:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {uni.popularSubjects.map((sub, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] bg-offwhite text-charcoal px-2 py-0.5 border border-navy/5"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={onOpenConsultation}
                    className="btn-secondary w-full text-xs font-semibold uppercase tracking-wider py-2.5 flex items-center justify-center gap-1.5"
                  >
                    <span>Check Eligibility</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
