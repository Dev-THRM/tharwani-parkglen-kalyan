import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, CheckCircle2, Loader2, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { BRAND, LEGAL_DOCUMENTS } from '../data/siteContent';
import { submitLead } from '../lib/submitLead';
import { EASE_LUXURY } from './MotionPrimitives';

interface EnquiryModalProps {
  open: boolean;
  context: string;
  onClose: () => void;
  onSubmitted?: () => void;
}

export function EnquiryModal({ open, context, onClose, onSubmitted }: EnquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [emailConfigured, setEmailConfigured] = useState(true);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (open) {
      setDone(false);
      setError('');
    }
  }, [open, context]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !mobile.trim()) {
      setError('Please enter your full name and mobile number.');
      return;
    }

    setError('');
    setSubmitting(true);
    const result = await submitLead({
      name: fullName,
      phone: mobile,
      email,
      source: context || 'Enquiry Modal',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || 'Could not send enquiry. Please try again.');
      return;
    }

    setEmailConfigured(result.configured);
    setDone(true);
    onSubmitted?.();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#235535]/78 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.34, ease: EASE_LUXURY }}
            data-lenis-prevent
            className="relative w-full max-w-md max-h-[92svh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white text-[#111111] p-5 sm:p-8 shadow-2xl border border-black/10"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-black/15 bg-white flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#111111] mb-1">
              Tharwani Parkglen Kalyan
            </div>
            <h3 className="font-serif text-[26px] font-bold leading-tight text-[#111111] pr-6">
              {context || 'Enquire Now'}
            </h3>

            {done ? (
              <div className="mt-6 rounded-2xl bg-[#f8f8f8] border border-black/10 p-6 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#111111] mx-auto mb-3" />
                <p className="font-serif text-2xl font-bold text-[#111111]">Request Received</p>
                <p className="mt-1.5 text-[13px] text-[#333333] leading-relaxed">
                  Our sales desk will share the requested details on <strong>{mobile}</strong>{' '}
                  shortly.
                </p>
                {!emailConfigured && (
                  <p className="mt-2 text-[11px] text-[#111111] bg-white border border-black/15 rounded-lg px-3 py-1.5">
                    Demo mode: add <code>VITE_WEB3FORMS_ACCESS_KEY</code> in <code>.env</code> for
                    live email delivery.
                  </p>
                )}
                <a
                  href={`https://wa.me/918369309759?text=${encodeURIComponent(
                    `Hi, I'm ${fullName}. Requesting: ${context} for Tharwani Parkglen Kalyan West.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-[#2a2a2a] text-white px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Connect on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-3.5">
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <input
                  id="modal-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  aria-label="Full Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full rounded-xl border-2 border-black/15 bg-white text-[#111111] placeholder:text-[#555555] px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#111111]"
                />
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-label="Mobile Number"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile Number *"
                  className="w-full rounded-xl border-2 border-black/15 bg-white text-[#111111] placeholder:text-[#555555] px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#111111]"
                />
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  aria-label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address (Optional)"
                  className="w-full rounded-xl border-2 border-black/15 bg-white text-[#111111] placeholder:text-[#555555] px-4 py-3 text-base sm:text-sm focus:outline-none focus:border-[#111111]"
                />
                {error && (
                  <p className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] hover:bg-[#2a2a2a] text-white border border-[#111111] py-3.5 text-xs font-bold uppercase tracking-[0.14em] cursor-pointer mt-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {submitting ? 'Sending...' : 'Request Instant Details'}
                </button>
                <p className="text-center text-[11px] text-[#333333]">
                  For Site Visit, Appointment Compulsory ·{' '}
                  <a href={BRAND.phoneTel} className="font-bold text-[#111111]">
                    {BRAND.phoneDisplay}
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface LightboxProps {
  image: { src: string; title: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (image) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#235535]/92 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.93 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <button
              onClick={onClose}
              aria-label="Close lightbox"
              className="self-end mb-3 w-10 h-10 rounded-full bg-[#ffffff] text-[#2f6f46] flex items-center justify-center hover:bg-[#d5ebdd] transition-colors cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={image.src}
              alt={image.title}
              className="max-h-[72svh] sm:max-h-[78vh] w-auto rounded-xl sm:rounded-2xl border-2 border-[#d5ebdd]/45 shadow-2xl object-contain bg-white"
            />
            <p className="mt-3 sm:mt-4 font-serif text-base sm:text-xl font-semibold text-[#d5ebdd] text-center px-2">
              {image.title}
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface LegalModalProps {
  docKey: 'disclaimer' | 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  const doc = docKey ? LEGAL_DOCUMENTS[docKey] : null;
  return (
    <AnimatePresence>
      {doc && (
        <div className="fixed inset-0 z-[92] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#235535]/82 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            data-lenis-prevent
            className="relative max-w-2xl w-full max-h-[88svh] sm:max-h-[82vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#f7faf7] text-[#1b221e] p-5 sm:p-9 shadow-2xl border-2 border-[#d5ebdd]/50"
          >
            <button
              onClick={onClose}
              aria-label="Close legal notice"
              className="sticky top-0 float-right w-9 h-9 rounded-full border border-[#c7dfd0] bg-white flex items-center justify-center hover:bg-[#2f6f46] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#327a4d] font-bold">
              Legal Information
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2f6f46] mt-1 pr-10">{doc.title}</h3>
            <div className="mt-5 space-y-4 text-[14px] leading-[1.75] text-[#4e5852]">
              {doc.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface FloatingDockProps {
  onEnquire: (context: string) => void;
  onScrollTop: () => void;
}

export function FloatingDock({ onEnquire, onScrollTop }: FloatingDockProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating Action Buttons */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.78 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.78 }}
              onClick={onScrollTop}
              aria-label="Scroll to top"
              className="w-11 h-11 rounded-full bg-[#ffffff] text-[#2f6f46] border-2 border-[#2f6f46]/25 shadow-lg flex items-center justify-center hover:bg-[#2f6f46] hover:text-[#ffffff] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          whileHover={{ scale: 1.06, y: -2 }}
          className="desktop-whatsapp-btn flex items-center gap-2.5 rounded-full bg-[#2f6f46] border border-[#d5ebdd]/50 text-[#ffffff] pl-4 pr-5 py-3 shadow-[0_12px_30px_rgba(35,85,53,0.4)]"
        >
          <MessageCircle className="w-5 h-5 text-[#d5ebdd]" />
          <span className="text-xs font-bold tracking-wide">WhatsApp</span>
        </motion.a>
      </div>

      {/* Mobile Sticky Bottom Dock (Safe-Area Aware for iOS/Android) */}
      <div className="mobile-bottom-dock lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#2f6f46]/97 backdrop-blur-xl border-t border-[#d5ebdd]/40 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] grid grid-cols-3 gap-2 shadow-[0_-10px_30px_rgba(35,85,53,0.35)]">
        <a
          href={BRAND.phoneTel}
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[#ffffff] text-[11px] font-bold"
        >
          <Phone className="w-4 h-4 text-[#d5ebdd]" />
          Call
        </a>
        <button
          onClick={() => onEnquire('Mobile Quick Enquiry')}
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 bg-[#ffffff] text-[#2f6f46] text-[11px] font-bold cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Enquire
        </button>
        <a
          href={BRAND.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[#ffffff] text-[11px] font-bold"
        >
          <MessageCircle className="w-4 h-4 text-[#7bf2a6]" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
