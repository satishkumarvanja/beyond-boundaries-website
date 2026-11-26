import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import DestinationSection from './components/DestinationSection';
import ServicesSection from './components/ServicesSection';
import ProcessTimeline from './components/ProcessTimeline';
import UniversitySection from './components/UniversitySection';
import StudentStories from './components/StudentStories';
import BlogSection from './components/BlogSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedDestinationForModal, setSelectedDestinationForModal] = useState(null);

  const handleOpenConsultation = (destination = null) => {
    setSelectedDestinationForModal(destination);
    setIsConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-offwhite text-charcoal font-sans antialiased selection:bg-gold/20 selection:text-navy">
      {/* 1. Sticky Navigation */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      <main>
        {/* 2. Full-Screen Cinematic Hero */}
        <Hero onOpenConsultation={() => handleOpenConsultation()} />

        {/* 3. Trust & Credibility Metrics */}
        <TrustSection />

        {/* 4. Study Destinations */}
        <DestinationSection
          onSelectDestination={(dest) => handleOpenConsultation(dest.name)}
        />

        {/* 5. Why Choose Us / Services */}
        <ServicesSection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 6. 7-Stage Process Timeline */}
        <ProcessTimeline onOpenConsultation={() => handleOpenConsultation()} />

        {/* 7. University Discovery & Filters */}
        <UniversitySection onOpenConsultation={() => handleOpenConsultation()} />

        {/* 8. Student Stories & Testimonials */}
        <StudentStories />

        {/* 9. Insights & Journal Resources */}
        <BlogSection />

        {/* 10. Final Call to Action */}
        <CTASection onOpenConsultation={() => handleOpenConsultation()} />
      </main>

      {/* 11. Comprehensive Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* 12. Floating WhatsApp Advisory Trigger */}
      <WhatsAppButton />

      {/* 13. Interactive Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        initialDestination={selectedDestinationForModal}
      />
    </div>
  );
}
