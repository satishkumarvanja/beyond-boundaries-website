import React from 'react';
import { destinations } from '../data/destinations';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from 'lucide-react';

export default function Footer({ onOpenConsultation }) {
  return (
    <footer className="bg-navy-950 text-white border-t border-navy/20 pt-20 pb-12 px-6 lg:px-12 selection:bg-gold/20 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Brand & Description (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gold text-navy font-serif text-xl font-bold flex items-center justify-center">
                B
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-white tracking-tight">
                  Beyond Boundaries
                </span>
                <span className="text-[10px] uppercase tracking-widest-editorial text-gold font-medium">
                  International Education Advisory
                </span>
              </div>
            </div>

            <p className="text-xs text-navy-200 leading-relaxed font-light max-w-sm">
              A premier Indian consultancy dedicated to ethical, transparent, and strategic higher education advisory. Guiding ambitious students to top universities across the UK, USA, Canada, Australia, and Europe.
            </p>

            <div className="p-3.5 bg-white/5 border border-white/10 text-xs text-navy-200 space-y-1">
              <span className="text-gold font-medium flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Regulatory Compliance
              </span>
              <p className="text-[11px] leading-relaxed">
                We operate strictly within the ethical guidelines of international education and official immigration frameworks.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest-editorial text-gold block">
              Navigation
            </span>
            <ul className="space-y-2.5 text-xs text-navy-100">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Study Destinations</a></li>
              <li><a href="#universities" className="hover:text-gold transition-colors">Universities</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Our Services</a></li>
              <li><a href="#process" className="hover:text-gold transition-colors">Our Process</a></li>
              <li><a href="#stories" className="hover:text-gold transition-colors">Student Stories</a></li>
              <li><a href="#blog" className="hover:text-gold transition-colors">Admissions Journal</a></li>
            </ul>
          </div>

          {/* Column 3: Destination Links (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest-editorial text-gold block">
              Study Destinations
            </span>
            <ul className="space-y-2.5 text-xs text-navy-100">
              {destinations.map((d) => (
                <li key={d.id}>
                  <a href={`#destination-${d.id}`} className="hover:text-gold transition-colors flex items-center gap-2">
                    <span>{d.flag}</span>
                    <span>Study in {d.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information Placeholders (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest-editorial text-gold block">
              Advisory Offices
            </span>
            <ul className="space-y-3 text-xs text-navy-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Headquarters:</strong> Barakhamba Road, Connaught Place, New Delhi 110001
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Regional Hubs:</strong> Mumbai (BKC) · Bengaluru (Indiranagar)
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>+44 7352676681 (WhatsApp) · +91 (011) 4892-0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>admissions@beyondboundaries.in</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="btn-gold w-full text-xs uppercase tracking-wider py-2.5"
              >
                Schedule Consultation
              </button>
            </div>
          </div>

        </div>

        {/* Social Links & Disclaimer Banner */}
        <div className="pt-8 border-t border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-navy-300 mr-2">Connect:</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-navy-200 hover:text-gold hover:border-gold transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-navy-200 hover:text-gold hover:border-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-navy-200 hover:text-gold hover:border-gold transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-navy-200 hover:text-gold hover:border-gold transition-colors"
                aria-label="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-navy-300">
              <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#disclaimer" className="hover:text-white transition-colors">Disclaimer</a>
              <a href="#sitemap" className="hover:text-white transition-colors">Sitemap</a>
            </div>

          </div>

          {/* Legal Disclaimer & Copyright */}
          <div className="p-4 bg-white/[0.03] border border-white/10 text-[11px] text-navy-300 space-y-2 leading-relaxed">
            <p>
              <strong>Legal Disclaimer:</strong> Beyond Boundaries Education Advisory is an independent educational consultancy. We do not guarantee admission to any academic institution, nor do we issue visas or guarantee immigration approval. Admissions and visa approvals are strictly at the sole discretion of the respective universities and national immigration authorities (e.g. UKVI, IRCC, US DOS, Australian Department of Home Affairs).
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-between pt-2 border-t border-white/5 text-[10px] text-navy-400">
              <span>© {new Date().getFullYear()} Beyond Boundaries Education Advisory Pvt. Ltd. All rights reserved.</span>
              <span className="mt-1 sm:mt-0">Designed & Engineered with Institutional Distinction</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
