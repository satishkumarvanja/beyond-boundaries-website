import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck, ArrowRight, Loader2, Calendar, Sparkles, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { destinations } from '../data/destinations';

const consultationSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full legal name'),
  email: z.string().email('Please enter a valid email address'),
  countryCode: z.string().default('+91'),
  phone: z
    .string()
    .min(1, 'Please enter your contact / WhatsApp number')
    .refine(
      (val) => {
        const digits = val.replace(/[\s\-\(\)\.\+]/g, '');
        return /^\d{7,15}$/.test(digits);
      },
      {
        message: 'Please enter a valid phone number (7 to 15 digits)',
      }
    ),
  destination: z.string().min(1, 'Please select your preferred study destination'),
  studyLevel: z.string().min(1, 'Please select your intended level of study'),
  intake: z.string().min(1, 'Please select your target intake season'),
  message: z.string().optional(),
});

export default function ConsultationModal({ isOpen, onClose, initialDestination }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      countryCode: '+91',
      destination: initialDestination || '',
      studyLevel: '',
      intake: '',
      message: '',
    },
  });

  React.useEffect(() => {
    if (initialDestination) {
      setValue('destination', initialDestination);
    }
  }, [initialDestination, setValue]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError(null);

    const sheetMonkeyEndpoint =
      import.meta.env.VITE_SHEET_MONKEY_URL ||
      'https://api.sheetmonkey.io/form/mEKnNAUeqHymkX9bu3YY9R';

    // Normalize phone number:
    const trimmedPhone = data.phone.trim();
    const formattedPhone = trimmedPhone.startsWith('+')
      ? trimmedPhone
      : `${data.countryCode} ${trimmedPhone}`;

    const payload = {
      'Full Name': data.fullName,
      'Email': data.email,
      'Phone Number': formattedPhone,
      'Preferred Destination': data.destination,
      'Intended Study Level': data.studyLevel,
      'Target Intake': data.intake,
      'Academic Background / Questions': data.message?.trim() || 'N/A',
      'Submitted At': new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };

    try {
      const response = await fetch(sheetMonkeyEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Sheet Monkey returned status ${response.status}`);
      }

      setIsSubmitted(true);
    } catch (err) {
      console.error('Error submitting to Sheet Monkey:', err);
      setSubmitError(
        'Unable to submit your enquiry at this moment. Please try again or reach out directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModalClose = () => {
    setIsSubmitted(false);
    setSubmitError(null);
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleModalClose}
            className="fixed inset-0 bg-navy-950/75 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-white border border-navy/15 shadow-editorial-elevated z-10 my-8 overflow-hidden"
          >
            {/* Top decorative accent bar */}
            <div className="h-1 bg-gradient-to-r from-navy via-gold to-navy" />

            {/* Close button */}
            <button
              onClick={handleModalClose}
              className="absolute top-5 right-5 p-2 text-charcoal-muted hover:text-navy hover:bg-offwhite transition-colors"
              aria-label="Close consultation modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-10 max-h-[85vh] overflow-y-auto">
              {isSubmitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gold/15 text-gold-dark flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <span className="eyebrow-badge">Consultation Confirmed</span>
                    <h3 className="font-serif text-3xl text-navy">We Look Forward to Speaking With You</h3>
                    <p className="text-charcoal-muted text-sm max-w-md mx-auto leading-relaxed">
                      Your profile assessment has been queued. A senior academic advisor will contact you within 24 business hours to confirm your scheduled video or in-person advisory session.
                    </p>
                  </div>
                  <div className="p-4 bg-offwhite border border-navy/10 text-xs text-charcoal max-w-md mx-auto text-left flex items-start gap-3">
                    <ShieldCheck className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                    <span>
                      <strong>Ethical Pledge:</strong> We respect your privacy. Your details are never sold or shared with unsolicited third-party agents.
                    </span>
                  </div>
                  <button onClick={handleModalClose} className="btn-primary mt-4">
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <span className="eyebrow-badge mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-gold-dark" /> 1-on-1 Personalized Advisory
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-navy">
                      Book Your Free Academic Consultation
                    </h2>
                    <p className="text-charcoal-muted text-xs sm:text-sm mt-1.5 leading-relaxed">
                      Receive an objective, transparent assessment of your profile, top university shortlist potential, and timeline from experienced education counselors.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ananya Sen"
                        {...register('fullName')}
                        className={`input-editorial ${errors.fullName ? 'border-red-500' : ''}`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Email & Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          placeholder="ananya@example.com"
                          {...register('email')}
                          className={`input-editorial ${errors.email ? 'border-red-500' : ''}`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                          Phone / WhatsApp Number *
                        </label>
                        <div className="flex gap-2">
                          <select
                            {...register('countryCode')}
                            className="bg-white border border-navy/15 px-3 py-3 text-sm text-charcoal w-24 shrink-0 focus:border-navy focus:outline-none"
                          >
                            <option value="+91">+91 (IN)</option>
                            <option value="+44">+44 (UK)</option>
                            <option value="+1">+1 (US/CA)</option>
                            <option value="+61">+61 (AU)</option>
                            <option value="+971">+971 (UAE)</option>
                          </select>
                          <input
                            type="tel"
                            placeholder="e.g. 9876543210"
                            {...register('phone')}
                            className={`input-editorial ${errors.phone ? 'border-red-500' : ''}`}
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Destination & Study Level */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                          Preferred Destination *
                        </label>
                        <select
                          {...register('destination')}
                          className={`input-editorial ${errors.destination ? 'border-red-500' : ''}`}
                        >
                          <option value="">Select country...</option>
                          {destinations.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.flag} {d.name}
                            </option>
                          ))}
                          <option value="Undecided / Open to Guidance">Undecided / Need Guidance</option>
                        </select>
                        {errors.destination && (
                          <p className="text-xs text-red-600 mt-1">{errors.destination.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                          Intended Study Level *
                        </label>
                        <select
                          {...register('studyLevel')}
                          className={`input-editorial ${errors.studyLevel ? 'border-red-500' : ''}`}
                        >
                          <option value="">Select level...</option>
                          <option value="Postgraduate (Master's / MBA)">Postgraduate (Master's / MBA)</option>
                          <option value="Undergraduate (Bachelor's)">Undergraduate (Bachelor's)</option>
                          <option value="Doctoral / PhD">Doctoral / PhD</option>
                          <option value="Post-Graduate Diploma">Post-Graduate Diploma</option>
                        </select>
                        {errors.studyLevel && (
                          <p className="text-xs text-red-600 mt-1">{errors.studyLevel.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Target Intake */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Target Intake Season *
                      </label>
                      <select
                        {...register('intake')}
                        className={`input-editorial ${errors.intake ? 'border-red-500' : ''}`}
                      >
                        <option value="">Select intake...</option>
                        <option value="Fall / Autumn 2025">Fall / Autumn 2025</option>
                        <option value="Spring / Winter 2026">Spring / Winter 2026</option>
                        <option value="Fall / Autumn 2026">Fall / Autumn 2026</option>
                        <option value="Exploring Options for Later">Exploring for Later</option>
                      </select>
                      {errors.intake && (
                        <p className="text-xs text-red-600 mt-1">{errors.intake.message}</p>
                      )}
                    </div>

                    {/* Optional Message */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                        Academic Background / Questions (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Mention your current CGPA/percentage, degree, or any specific institutions of interest..."
                        {...register('message')}
                        className="input-editorial"
                      />
                    </div>

                    {/* Error Notice */}
                    {submitError && (
                      <div className="p-3.5 bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium">{submitError}</p>
                          <a
                            href="https://wa.me/447352676681?text=Hello%20Beyond%20Boundaries%2C%20I%20would%20like%20to%20book%20a%20consultation"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-1 font-semibold underline text-red-800 hover:text-red-950"
                          >
                            Contact us directly on WhatsApp instead
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Ethical note */}
                    <div className="flex items-start gap-2.5 pt-1 text-xs text-charcoal-muted">
                      <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>
                        Our consultations are strictly advisory. We do not charge students for initial profile evaluations or offer misleading visa guarantees.
                      </span>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn-primary w-full py-4 text-sm font-semibold tracking-wide flex items-center justify-center gap-2 group"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Securing Your Advisory Slot...</span>
                          </>
                        ) : (
                          <>
                            <span>Confirm Free Consultation Request</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
