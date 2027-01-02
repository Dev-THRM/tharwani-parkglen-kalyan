import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteContent';
import { EASE_LUXURY, MagneticWrap } from './MotionPrimitives';

interface NavbarProps {
  onEnquire: (context: string) => void;
  onNavigate: (href: string, onDone?: () => void) => void;
  isNight?: boolean;
}

export function Navbar({ onEnquire, onNavigate, isNight = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  // Prevents scroll-spy from bouncing across intermediate tabs while jumping to a clicked tab
  const navLockRef = useRef(false);
  const unlockTimerRef = useRef<number | null>(null);
  const historyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let ticking = false;

    const scheduleReplacePath = (path: string) => {
      if (window.location.pathname === path && !window.location.hash) return;
      if (historyTimerRef.current) window.clearTimeout(historyTimerRef.current);
      historyTimerRef.current = window.setTimeout(() => {
        if (window.location.pathname !== path || window.location.hash) {
          window.history.replaceState(null, '', path);
        }
      }, 280);
    };

    const updateSpy = () => {
      ticking = false;
      const sy = window.scrollY;
      setScrolled((prev) => (prev === (sy > 40) ? prev : sy > 40));

      // While a programmatic tab jump is in progress, keep the clicked pill locked cleanly
      if (navLockRef.current) return;

      if (sy < 260) {
        setActiveHref('');
        scheduleReplacePath('/');
        return;
      }

      // Near very bottom of document → always highlight last tab (Contact Us)
      const atBottom =
        window.innerHeight + sy >= document.documentElement.scrollHeight - 80;
      if (atBottom) {
        const lastHref = NAV_LINKS[NAV_LINKS.length - 1].href;
        setActiveHref(lastHref);
        scheduleReplacePath(`/${lastHref.slice(1)}`);
        return;
      }

      // Otherwise pick the last section whose top has crossed below the navbar threshold
      const threshold = 180;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.querySelector(link.href);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = link.href;
        }
      }
      setActiveHref(current);
      if (current) {
        scheduleReplacePath(`/${current.slice(1)}`);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateSpy);
      }
    };

    // If the user manually scrolls with wheel/touch, release the nav lock immediately
    const releaseLock = () => {
      if (navLockRef.current) {
        navLockRef.current = false;
        if (unlockTimerRef.current) {
          window.clearTimeout(unlockTimerRef.current);
          unlockTimerRef.current = null;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchstart', releaseLock, { passive: true });
    updateSpy();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
      if (historyTimerRef.current) window.clearTimeout(historyTimerRef.current);
    };
  }, []);

  // Lock background scroll while mobile menu drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);

    // Lock spy and jump pill directly to clicked section ONCE (zero bouncing!)
    navLockRef.current = true;
    setActiveHref(href === '#top' ? '' : href);

    if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current);
    // Safety fallback unlock in case scroll completes without callback
    unlockTimerRef.current = window.setTimeout(() => {
      navLockRef.current = false;
    }, 1450);

    onNavigate(href, () => {
      navLockRef.current = false;
      if (unlockTimerRef.current) {
        window.clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }
    });
  };

  return (
    <>
      <header className="font-nav fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_LUXURY }}
          className={`pointer-events-auto max-w-[1440px] mx-auto rounded-full px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-3 transition-all duration-500 ${
            isNight
              ? scrolled
                ? 'bg-[#0f2419]/94 backdrop-blur-2xl border border-[#d5ebdd]/22 shadow-[0_14px_42px_rgba(0,0,0,0.5)]'
                : 'bg-[#0f2419]/80 backdrop-blur-xl border border-[#d5ebdd]/20 shadow-[0_12px_36px_rgba(0,0,0,0.38)]'
              : scrolled
                ? 'bg-[#f3f8f4]/96 backdrop-blur-2xl border border-[#8ab398]/65 shadow-[0_14px_42px_rgba(35,85,53,0.14)]'
                : 'bg-[#ffffff]/90 backdrop-blur-xl border border-[#c7dfd0] shadow-[0_10px_30px_rgba(47,111,70,0.09)]'
          }`}
        >
          {/* Left Brand Emblem */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex items-center gap-2 shrink-0 pl-0.5 sm:pl-1"
          >
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="rounded-full px-2.5 sm:px-3.5 py-1.5 transition-all duration-300 border bg-white border-[#c7dfd0] shadow-sm"
            >
              <img
                src={BRAND.logo}
                alt="Tharwani Parkglen Logo"
                className="h-5.5 sm:h-7 w-auto object-contain"
              />
            </motion.div>
          </a>

          {/* Center Floating Nav Links */}
          <nav
            aria-label="Primary navigation"
            className={`hidden xl:flex items-center gap-0.5 rounded-full p-1 border transition-colors duration-300 ${
              isNight
                ? 'bg-[#163022]/85 border-[#d5ebdd]/16'
                : 'bg-[#f3f8f4]/95 border-[#c7dfd0]'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={`/${link.href.slice(1)}`}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-2.5 2xl:px-3.5 py-2 rounded-full text-[11px] 2xl:text-[12px] font-semibold uppercase tracking-[0.05em] 2xl:tracking-[0.06em] whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? isNight
                        ? 'text-[#2f6f46]'
                        : 'text-[#ffffff]'
                      : isNight
                        ? 'text-[#ffffff]/90 hover:text-[#d5ebdd]'
                        : 'text-[#1b221e]/90 hover:text-[#2f6f46]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 240, damping: 28 }}
                      className={`absolute inset-0 rounded-full ${
                        isNight ? 'bg-[#ffffff]' : 'bg-[#2f6f46]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BRAND.phoneTel}
              className={`hidden md:inline-flex items-center gap-2 rounded-full pl-2 pr-4 py-1.5 text-[13.5px] font-semibold tracking-wide transition-all duration-300 border ${
                isNight
                  ? 'border-[#d5ebdd]/28 text-[#f2f7f4] bg-[#163022] hover:border-[#d5ebdd]/60'
                  : 'border-[#2f6f46]/20 text-[#2f6f46] bg-white hover:border-[#327a4d] hover:text-[#327a4d]'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  isNight ? 'bg-[#ffffff] text-[#2f6f46]' : 'bg-[#2f6f46] text-[#ffffff]'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span className="tabular-nums">9987594226</span>
            </a>

            <MagneticWrap className="hidden sm:inline-block">
              <button
                onClick={() => onEnquire('General Project Enquiry')}
                className={`btn-sheen inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.11em] transition-all duration-300 cursor-pointer border ${
                  isNight
                    ? 'bg-[#ffffff] hover:bg-[#e4efe8] text-[#2f6f46] border-[#d4e4da]/40'
                    : 'bg-[#2f6f46] hover:bg-[#3e8a59] text-[#ffffff] border-[#2f6f46] shadow-[0_4px_14px_rgba(47,111,70,0.18)]'
                }`}
              >
                <span>Enquire</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </MagneticWrap>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors cursor-pointer ${
                isNight
                  ? 'border-[#d5ebdd]/40 text-[#d5ebdd] bg-[#235535]/55 hover:bg-[#ffffff] hover:text-[#2f6f46]'
                  : 'border-[#2f6f46]/22 text-[#2f6f46] bg-white hover:bg-[#2f6f46] hover:text-[#ffffff]'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile / Tablet Luxury Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[80] bg-[#235535]/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: EASE_LUXURY }}
              data-lenis-prevent
              className={`font-nav fixed top-0 right-0 bottom-0 z-[85] w-[86vw] max-w-sm text-[#ffffff] px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-7 flex flex-col justify-between overflow-y-auto shadow-2xl border-l transition-colors ${
                isNight
                  ? 'bg-[#0d1e14] border-[#d5ebdd]/20'
                  : 'bg-[#2f6f46] border-[#d5ebdd]/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-[#ffffff]/15">
                  <div className="bg-[#ffffff] rounded-full px-3.5 py-1.5 shadow-sm">
                    <img src={BRAND.logo} alt="Tharwani Parkglen" className="h-6 w-auto" />
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="w-10 h-10 rounded-full border border-[#d5ebdd]/35 flex items-center justify-center text-[#d5ebdd] hover:bg-[#d5ebdd] hover:text-[#2f6f46] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-4 sm:mt-6 flex flex-col">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = activeHref === link.href;
                    return (
                      <motion.a
                        key={link.href}
                        href={`/${link.href.slice(1)}`}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.03 * idx, duration: 0.35, ease: EASE_LUXURY }}
                        className={`font-serif text-[18px] sm:text-[21px] font-semibold py-2.5 sm:py-3 border-b border-[#ffffff]/10 flex items-center justify-between transition-colors ${
                          isActive ? 'text-[#d5ebdd]' : 'text-[#ffffff]/92 hover:text-[#d5ebdd]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                              isActive ? 'bg-[#d5ebdd] opacity-100' : 'bg-[#ffffff]/30 opacity-40'
                            }`}
                          />
                          {link.label}
                        </span>
                        <span className="text-[11px] font-sans tracking-widest text-[#d5ebdd]/65">
                          0{idx + 1}
                        </span>
                      </motion.a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BRAND.phoneTel}
                    className="flex items-center justify-center gap-1.5 rounded-full py-3 border border-[#d5ebdd]/45 text-[#d5ebdd] text-xs font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Now
                  </a>
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full py-3 bg-[#1f6a3c] text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquire('Schedule a Site Visit');
                  }}
                  className="btn-sheen w-full rounded-full py-3.5 bg-[#ffffff] hover:bg-[#e4efe8] text-[#2f6f46] border border-[#d4e4da]/35 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Book Site Visit
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
