import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, FAQ_ITEMS } from '../data/siteContent';
import { submitLead } from '../lib/submitLead';
import { EASE_LUXURY, MagneticWrap, Reveal, SectionHeading } from './MotionPrimitives';

interface FaqAndContactProps {
  onEnquire: (context: string) => void;
  onOpenLegal: (key: 'disclaimer' | 'privacy' | 'terms') => void;
  onNavigate: (href: string) => void;
}

function makeCaptcha() {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 7) + 1;
  return { a, b, answer: a + b };
}

export function FaqAndContact({ onEnquire, onOpenLegal, onNavigate }: FaqAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [captcha, setCaptcha] = useState(() => makeCaptcha());
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailConfigured, setEmailConfigured] = useState(true);

  const whatsappPrefill = useMemo(() => {
    const msg = `Hello! I'm ${name || 'interested'}. I would like to know more about Tharwani Parkglen Kalyan West.`;
    return `https://wa.me/918369309759?text=${encodeURIComponent(msg)}`;
  }, [name]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your full name and mobile number.');
      return;
    }
    if (Number(captchaInput.trim()) !== captcha.answer) {
      setError('Incorrect security sum. Please try again.');
      return;
    }

    setError('');
    setSubmitting(true);
    const result = await submitLead({
      name,
      phone,
      email,
      source: 'Contact Sales Office Form',
      botcheck,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || 'Could not send enquiry. Please try again.');
      return;
    }

    setEmailConfigured(result.configured);
    setSubmitted(true);
  };

  return (
    <>
      {/* FAQ Section (Cream Warm) */}
      <section id="faqs" className="cream-pattern py-16 sm:py-24 lg:py-28 bg-[#f3f8f4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <SectionHeading
            eyebrow="Good to Know"
            title="Frequently Asked"
            italicAccent="Questions"
            subtitle="Everything buyers and investors commonly ask about Tharwani Parkglen Kalyan West, MahaRERA verification, configurations, and possession timeline."
          />

          <div className="mt-12 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_LUXURY }}
                  className={`rounded-2xl border-2 transition-all duration-300 ${
                    isOpen
                      ? 'bg-white border-[#2f6f46]/40 shadow-[0_14px_34px_rgba(47,111,70,0.09)]'
                      : 'bg-white/80 border-[#c7dfd0] hover:border-[#2f6f46]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer"
                  >
                    <span className="font-serif text-[16.5px] sm:text-[21px] text-[#2f6f46] font-semibold leading-snug">
                      <span className="text-[#327a4d] mr-2 italic">Q.</span>
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full shrink-0 flex items-center justify-center border transition-colors ${
                        isOpen
                          ? 'bg-[#2f6f46] text-[#d5ebdd] border-[#2f6f46]'
                          : 'border-[#2f6f46]/25 text-[#2f6f46]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: EASE_LUXURY }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-6 pb-5 sm:pb-6 text-[13.8px] sm:text-[14.8px] leading-[1.7] text-[#4e5852] border-t border-[#c7dfd0] pt-3.5 sm:pt-4">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <Reveal delay={0.18}>
            <div className="mt-10 text-center">
              <MagneticWrap>
                <button
                  onClick={() => onEnquire('Request Final Quote & Exclusive Offers')}
                  className="btn-sheen rounded-full bg-[#2f6f46] text-[#ffffff] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#3b8254] transition-colors cursor-pointer shadow-lg"
                >
                  Get Final Quote
                </button>
              </MagneticWrap>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Us + MahaRERA QR + Form (Royal Green) */}
      <section
        id="contact"
        className="relative py-16 sm:py-24 lg:py-32 bg-[#2f6f46] text-[#ffffff] overflow-hidden"
      >
        <div className="hidden sm:block pointer-events-none absolute -top-20 right-0 w-[440px] h-[440px] rounded-full bg-[#d5ebdd]/16 blur-[120px] animate-orb" />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info & Genuine MahaRERA QR */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Get in Touch"
                title="Contact"
                italicAccent="Sales Office"
                subtitle="For Site Visit, Appointment Compulsory. Speak with our authorized advisory desk for brochures, floor plans, cost sheets, and guided visits."
                align="left"
                light
              />

              <div className="mt-9 space-y-4">
                <div className="rounded-2xl bg-white border border-white/90 p-5 flex items-center gap-4 shadow-[0_14px_34px_rgba(35,85,53,0.2)]">
                  <div className="w-12 h-12 rounded-xl bg-[#e6f2ea] border border-[#c7dfd0] flex items-center justify-center text-[#2f6f46] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-[#327a4d] font-bold">
                      Address
                    </div>
                    <div className="text-[15px] sm:text-[15.5px] text-[#1b221e] font-semibold mt-0.5 break-words">
                      {BRAND.locationShort}
                    </div>
                  </div>
                </div>

                <a
                  href={BRAND.phoneTel}
                  className="rounded-2xl bg-white border border-white/90 hover:border-[#c7dfd0] hover:-translate-y-0.5 p-5 flex items-center gap-4 transition-all shadow-[0_14px_34px_rgba(35,85,53,0.2)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#e6f2ea] border border-[#c7dfd0] flex items-center justify-center text-[#2f6f46] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-[#327a4d] font-bold">
                      Mobile
                    </div>
                    <div className="text-[15.5px] sm:text-[16px] text-[#1b221e] font-bold mt-0.5">
                      {BRAND.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND.email}`}
                  className="rounded-2xl bg-white border border-white/90 hover:border-[#c7dfd0] hover:-translate-y-0.5 p-5 flex items-center gap-4 transition-all shadow-[0_14px_34px_rgba(35,85,53,0.2)]"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#e6f2ea] border border-[#c7dfd0] flex items-center justify-center text-[#2f6f46] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10.5px] uppercase tracking-[0.2em] text-[#327a4d] font-bold">
                      Email
                    </div>
                    <div className="text-[14px] sm:text-[15.5px] text-[#1b221e] font-semibold mt-0.5 break-all">
                      {BRAND.email}
                    </div>
                  </div>
                </a>
              </div>

              {/* MahaRERA QR Card */}
              <Reveal delay={0.18}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 24px 60px rgba(255,255,255,0.16)' }}
                  transition={{ duration: 0.3, ease: EASE_LUXURY }}
                  className="mt-7 rounded-2xl bg-[#ffffff] text-[#1b221e] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-5 max-w-md shadow-2xl border-2 border-[#d5ebdd]/60"
                >
                  <img
                    src={BRAND.reraQr}
                    alt={`MahaRERA QR Code ${BRAND.reraNumber}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl border border-[#c7dfd0] p-1 bg-white shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#2f6f46]">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      MahaRERA Registered
                    </div>
                    <div className="font-mono text-[12.5px] sm:text-[14.5px] font-bold text-[#2f6f46] mt-1 break-all">
                      {BRAND.reraNumber}
                    </div>
                    <a
                      href={BRAND.reraPortalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#327a4d] hover:underline"
                    >
                      Verify on MahaRERA Portal
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              </Reveal>
            </div>

            {/* Right Interactive Enquiry Form (Cream White Card) */}
            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="rounded-3xl bg-[#ffffff] text-[#1b221e] p-5 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.32)] border-2 border-[#d5ebdd]/50">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#2f6f46]">
                  Enquire Now
                </p>
                <h3 className="mt-1 font-serif text-[1.75rem] sm:text-[2.25rem] text-[#2f6f46] font-bold leading-tight">
                  Schedule Your <span className="italic text-[#327a4d]">Private Tour</span>
                </h3>
                <p className="mt-2 text-[13px] text-[#4e5852]">
                  For Site Visit, Appointment Compulsory · Instant Brochure &amp; Cost Sheet
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 rounded-2xl bg-white border-2 border-[#2f6f46]/25 p-7 text-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#2f6f46] mx-auto mb-3" />
                    <h4 className="font-serif text-2xl text-[#2f6f46] font-bold">
                      Thank You, {name}!
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#4e5852]">
                      Your enquiry for <strong>Tharwani Parkglen Kalyan West</strong> has been{' '}
                      {emailConfigured ? 'received by our sales team' : 'prepared'}. Our advisor
                      will reach out on <strong>{phone}</strong> shortly, or connect instantly on
                      WhatsApp.
                    </p>
                    {!emailConfigured && (
                      <p className="mt-2 text-[11px] text-[#327a4d] bg-[#ffffff] border border-[#d5ebdd]/40 rounded-lg px-3 py-1.5">
                        Demo mode: add <code>VITE_WEB3FORMS_ACCESS_KEY</code> in <code>.env</code>{' '}
                        to enable live email delivery.
                      </p>
                    )}
                    <div className="mt-5 flex flex-wrap justify-center gap-3">
                      <a
                        href={whatsappPrefill}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[#2f6f46] text-[#ffffff] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] hover:bg-[#3b8254] transition-colors"
                      >
                        Chat on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setPhone('');
                          setEmail('');
                          setCaptchaInput('');
                          setCaptcha(makeCaptcha());
                        }}
                        className="rounded-full border-2 border-[#2f6f46]/25 px-5 py-3 text-xs font-bold text-[#2f6f46] cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                    {/* Hidden spam honeypot */}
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
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#2f6f46] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border-2 border-[#c7dfd0] bg-white px-4 py-3 sm:py-3.5 text-base sm:text-[14.5px] text-[#1b221e] focus:outline-none focus:border-[#2f6f46] focus:ring-2 focus:ring-[#2f6f46]/15 transition-all"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#2f6f46] mb-1.5"
                        >
                          Mobile Number *
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-xl border-2 border-[#c7dfd0] bg-white px-4 py-3 sm:py-3.5 text-base sm:text-[14.5px] text-[#1b221e] focus:outline-none focus:border-[#2f6f46] focus:ring-2 focus:ring-[#2f6f46]/15 transition-all"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#2f6f46] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border-2 border-[#c7dfd0] bg-white px-4 py-3 sm:py-3.5 text-base sm:text-[14.5px] text-[#1b221e] focus:outline-none focus:border-[#2f6f46] focus:ring-2 focus:ring-[#2f6f46]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-captcha"
                        className="block text-[11px] uppercase tracking-[0.16em] font-bold text-[#2f6f46] mb-1.5"
                      >
                        Captcha Verification *
                      </label>
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <div className="shrink-0 rounded-xl bg-[#2f6f46] text-[#d5ebdd] px-3 sm:px-4 py-3 sm:py-3.5 font-mono text-[13px] sm:text-sm font-bold tracking-wider select-none flex items-center gap-2">
                          <span>
                            {captcha.a} + {captcha.b} = ?
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setCaptcha(makeCaptcha());
                              setCaptchaInput('');
                            }}
                            aria-label="Refresh captcha"
                            className="hover:rotate-180 transition-transform duration-300 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          id="contact-captcha"
                          name="captcha"
                          type="text"
                          inputMode="numeric"
                          required
                          value={captchaInput}
                          onChange={(e) => setCaptchaInput(e.target.value)}
                          placeholder="Answer"
                          className="flex-1 min-w-0 rounded-xl border-2 border-[#c7dfd0] bg-white px-3.5 sm:px-4 py-3 sm:py-3.5 text-base sm:text-[14.5px] text-[#1b221e] focus:outline-none focus:border-[#2f6f46] focus:ring-2 focus:ring-[#2f6f46]/15 transition-all"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-[12.5px] text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2f6f46] hover:bg-[#3e8a59] text-white border border-[#2f6f46] py-4 text-[12.5px] font-bold uppercase tracking-[0.15em] shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-all cursor-pointer mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                      {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                    </button>

                    <p className="text-center text-[11.5px] text-[#4e5852]">
                      Or call directly on{' '}
                      <a href={BRAND.phoneTel} className="font-bold text-[#2f6f46] underline">
                        {BRAND.phoneDisplay}
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer & Legal Disclaimer (Deep Royal Green) */}
      <footer className="bg-[#235535] text-[#ffffff]/80 border-t border-[#d5ebdd]/30 pt-12 pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:pb-12">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#ffffff]/12">
            <div className="bg-[#ffffff] rounded-xl px-3.5 py-2 shadow-sm">
              <img src={BRAND.logo} alt="Tharwani Parkglen" className="h-7 w-auto" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] font-semibold">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#top');
                }}
                className="hover:text-[#d5ebdd] transition-colors"
              >
                Home
              </a>
              <span className="text-[#ffffff]/25">|</span>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#about');
                }}
                className="hover:text-[#d5ebdd] transition-colors"
              >
                About Us
              </a>
              <span className="text-[#ffffff]/25">|</span>
              <a
                href="/amenities"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#amenities');
                }}
                className="hover:text-[#d5ebdd] transition-colors"
              >
                Amenities
              </a>
              <span className="text-[#ffffff]/25">|</span>
              <a
                href="/blogs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#blogs');
                }}
                className="hover:text-[#d5ebdd] transition-colors"
              >
                Blogs
              </a>
              <span className="text-[#ffffff]/25">|</span>
              <button
                onClick={() => onOpenLegal('disclaimer')}
                className="hover:text-[#d5ebdd] transition-colors cursor-pointer"
              >
                Disclaimer
              </button>
              <span className="text-[#ffffff]/25">|</span>
              <button
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#d5ebdd] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span className="text-[#ffffff]/25">|</span>
              <button
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#d5ebdd] transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span className="text-[#ffffff]/25">|</span>
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admin');
                }}
                className="hover:text-[#d5ebdd] transition-colors text-[#d5ebdd]/80"
              >
                Admin
              </a>
            </div>
          </div>

          <div className="mt-7 text-center max-w-4xl mx-auto space-y-2">
            <p className="text-[11.5px] leading-[1.7] text-[#ffffff]/72">
              <strong className="text-[#d5ebdd]">DISCLAIMER:</strong> {BRAND.partnerName} having
              RERA <strong>{BRAND.partnerRera}</strong> is a marketing/channel partner of{' '}
              {BRAND.developerAlt}. This is an independently managed marketing platform and is not
              the official website or social media platform of {BRAND.name}. Authorised partner:{' '}
              {BRAND.partnerRep} ({BRAND.partnerPhone} · {BRAND.partnerEmail}). For official
              information, please refer to {BRAND.developerAlt}’s verified platforms and{' '}
              <a
                href={BRAND.reraPortalUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#d5ebdd] underline"
              >
                maharera.maharashtra.gov.in
              </a>{' '}
              (Project RERA: {BRAND.reraNumber}).
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
