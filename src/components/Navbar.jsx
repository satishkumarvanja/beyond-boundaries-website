import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Phone,
  Mail,
  Sparkles,
  Compass,
} from 'lucide-react';
import { destinations } from '../data/destinations';

export default function Navbar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const dropdownRef = useRef(null);

  // Detect scroll for elevation & active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'destinations', 'universities', 'services', 'process', 'stories', 'blog'];
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close destinations dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDestinationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll on mobile menu
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsDestinationsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'destinations', label: 'Destinations', href: '#destinations', isDropdown: true },
    { id: 'universities', label: 'Universities', href: '#universities' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'process', label: 'Process', href: '#process' },
    { id: 'stories', label: 'Stories', href: '#stories' },
    { id: 'blog', label: 'Journal', href: '#blog' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-editorial border-b border-navy/10 py-3'
            : 'bg-gradient-to-b from-navy-950/85 via-navy-950/40 to-transparent py-4 lg:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-12">
            
            {/* 1. Left: Brand Logo & Title */}
            <a href="#home" className="flex items-center gap-3 shrink-0 group">
              <div
                className={`w-9 h-9 flex items-center justify-center font-serif text-lg font-bold transition-all duration-300 ${
                  isScrolled
                    ? 'bg-navy text-gold border border-navy/20'
                    : 'bg-white/10 text-gold border border-white/25 backdrop-blur-sm'
                }`}
              >
                B
              </div>
              <div className="flex flex-col justify-center">
                <span
                  className={`font-serif text-xl tracking-tight leading-tight transition-colors duration-300 ${
                    isScrolled ? 'text-navy' : 'text-white'
                  }`}
                >
                  Beyond Boundaries
                </span>
                <span
                  className={`text-[9px] uppercase tracking-widest-editorial leading-none mt-0.5 font-medium transition-colors duration-300 ${
                    isScrolled ? 'text-charcoal-muted' : 'text-navy-100/75'
                  }`}
                >
                  Education Advisory
                </span>
              </div>
            </a>

            {/* 2. Center: Navigation Items with Precise Alignment */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;

                if (link.isDropdown) {
                  return (
                    <div
                      key={link.id}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setIsDestinationsOpen(true)}
                      onMouseLeave={() => setIsDestinationsOpen(false)}
                    >
                      <button
                        onClick={() => setIsDestinationsOpen(!isDestinationsOpen)}
                        className={`inline-flex items-center gap-1 px-3 py-2 text-[13px] font-medium tracking-wide transition-colors rounded-none relative ${
                          isScrolled
                            ? isActive
                              ? 'text-navy font-semibold'
                              : 'text-charcoal/80 hover:text-navy hover:bg-navy/5'
                            : isActive
                            ? 'text-white font-semibold'
                            : 'text-white/80 hover:text-white hover:bg-white/10'
                        }`}
                        aria-expanded={isDestinationsOpen}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 opacity-70 ${
                            isDestinationsOpen ? 'rotate-180 text-gold opacity-100' : ''
                          }`}
                        />
                        {isActive && (
                          <motion.span
                            layoutId="navActiveIndicator"
                            className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>

                      {/* Destinations Dropdown Card */}
                      <AnimatePresence>
                        {isDestinationsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[580px] z-50"
                          >
                            <div className="bg-white border border-navy/15 shadow-editorial-elevated p-5">
                              {/* Dropdown Header */}
                              <div className="pb-3 mb-3 border-b border-navy/10 flex items-center justify-between">
                                <span className="text-[11px] font-semibold uppercase tracking-widest-editorial text-gold-dark">
                                  Study Destinations
                                </span>
                                <a
                                  href="#destinations"
                                  onClick={() => setIsDestinationsOpen(false)}
                                  className="text-xs font-medium text-navy hover:text-gold-dark transition-colors inline-flex items-center gap-1"
                                >
                                  Compare All <ArrowRight className="w-3 h-3" />
                                </a>
                              </div>

                              {/* 6-Card Symmetric Grid */}
                              <div className="grid grid-cols-2 gap-2.5">
                                {destinations.map((dest) => (
                                  <a
                                    key={dest.id}
                                    href={`#destination-${dest.id}`}
                                    onClick={() => setIsDestinationsOpen(false)}
                                    className="flex items-center gap-3 p-2.5 hover:bg-offwhite border border-transparent hover:border-navy/10 transition-colors group"
                                  >
                                    <span className="text-xl shrink-0 group-hover:scale-110 transition-transform">
                                      {dest.flag}
                                    </span>
                                    <div className="min-w-0">
                                      <span className="text-xs font-serif text-navy block group-hover:text-gold-dark transition-colors truncate">
                                        {dest.name}
                                      </span>
                                      <span className="text-[10px] text-charcoal-muted truncate block">
                                        {dest.tagline.split('&')[0]}
                                      </span>
                                    </div>
                                  </a>
                                ))}

                                {/* 6th Tile: Guidance CTA */}
                                <div
                                  onClick={() => {
                                    setIsDestinationsOpen(false);
                                    onOpenConsultation();
                                  }}
                                  className="flex items-center gap-3 p-2.5 bg-navy text-white cursor-pointer hover:bg-navy-950 transition-colors"
                                >
                                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 text-gold">
                                    <Compass className="w-3.5 h-3.5" />
                                  </div>
                                  <div className="min-w-0">
                                    <span className="text-xs font-semibold text-gold block truncate">
                                      Need Guidance?
                                    </span>
                                    <span className="text-[10px] text-navy-200 block truncate">
                                      1-on-1 Profile Evaluation
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`inline-flex items-center px-3 py-2 text-[13px] font-medium tracking-wide transition-colors rounded-none relative ${
                      isScrolled
                        ? isActive
                          ? 'text-navy font-semibold'
                          : 'text-charcoal/80 hover:text-navy hover:bg-navy/5'
                        : isActive
                        ? 'text-white font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActiveIndicator"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* 3. Right: Sleek Action Button */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenConsultation}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isScrolled
                    ? 'bg-navy text-white hover:bg-navy-950 border border-navy shadow-sm'
                    : 'bg-gold text-navy hover:bg-gold-light border border-gold-dark/40 shadow-gold-glow'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                <span>Book Consultation</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 transition-colors ${
                isScrolled ? 'text-navy' : 'text-white'
              }`}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white border-l border-navy/15 z-50 lg:hidden flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div className="space-y-6">
                
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-4 border-b border-navy/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-navy text-gold font-serif text-lg font-bold flex items-center justify-center">
                      B
                    </div>
                    <div>
                      <span className="font-serif text-lg text-navy block leading-none">Beyond Boundaries</span>
                      <span className="text-[9px] uppercase tracking-wider text-charcoal-muted font-medium">Navigation</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 text-charcoal hover:text-navy hover:bg-offwhite rounded"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Links */}
                <nav className="space-y-1">
                  {navLinks.map((link) => (
                    <div key={link.id}>
                      <a
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between py-2.5 px-3 text-sm font-medium transition-colors ${
                          activeSection === link.id
                            ? 'bg-offwhite text-navy font-semibold border-l-2 border-gold'
                            : 'text-charcoal hover:text-navy hover:bg-offwhite/50'
                        }`}
                      >
                        <span>{link.label}</span>
                        {activeSection === link.id && (
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        )}
                      </a>

                      {link.isDropdown && (
                        <div className="pl-6 pr-3 py-1 space-y-1 border-l border-navy/10 ml-4 my-1">
                          {destinations.map((d) => (
                            <a
                              key={d.id}
                              href={`#destination-${d.id}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-2 py-1.5 text-xs text-charcoal-muted hover:text-navy"
                            >
                              <span>{d.flag}</span>
                              <span>{d.name}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-6 border-t border-navy/10 space-y-4">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Book Consultation</span>
                </button>

                <div className="text-xs text-charcoal-muted space-y-1.5">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                    <span>+44 7352676681 (WhatsApp)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                    <span>admissions@beyondboundaries.in</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
