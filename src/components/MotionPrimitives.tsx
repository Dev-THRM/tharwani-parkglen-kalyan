import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] bg-gradient-to-r from-[#327a4d] via-[#d5ebdd] to-[#8ab398] pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  blur?: boolean;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  x = 0,
  duration = 0.62,
}: RevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        x,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        x: 0,
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** GPU-composited scroll-linked parallax image frame */
interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  depth?: number;
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  depth = 26,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-depth, depth]);

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: 'inset(10% 0% 10% 0% round 22px)', opacity: 0.45 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, ease: EASE_LUXURY }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        style={{ y, scale: 1.12 }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </motion.div>
  );
}

/** Interactive 3D tilt card with moving glossy sheen */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  dark?: boolean;
}

export function TiltCard({ children, className = '', onClick, dark = false }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 22,
  });

  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, ${
    dark ? 'rgba(255,255,255,0.16)' : 'rgba(47,111,70,0.09)'
  }, transparent 70%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="tilt-perspective h-full">
      <motion.div
        ref={ref}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.985 }}
        className={`relative h-full will-change-transform ${className}`}
      >
        <motion.div
          style={{ background: sheen }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        />
        {children}
      </motion.div>
    </div>
  );
}

/** Cursor-attracted magnetic button wrapper */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
}

export function MagneticWrap({ children, className = '' }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Scroll-linked rotating decorative royal crest seal */
export function RoyalCrest({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 320]);
  const color = light ? '#d5ebdd' : '#2f6f46';

  return (
    <motion.svg
      style={{ rotate }}
      viewBox="0 0 160 160"
      className={`w-28 h-28 sm:w-40 sm:h-40 pointer-events-none select-none opacity-20 ${className}`}
      fill="none"
    >
      <circle cx="80" cy="80" r="72" stroke={color} strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="80" cy="80" r="56" stroke={color} strokeWidth="1" />
      <circle cx="80" cy="80" r="36" stroke={color} strokeWidth="0.7" strokeDasharray="2 4" />
      <path d="M80 12 L86 24 L80 30 L74 24 Z" fill={color} />
      <path d="M80 130 L86 136 L80 148 L74 136 Z" fill={color} />
      <path d="M12 80 L24 74 L30 80 L24 86 Z" fill={color} />
      <path d="M130 80 L136 74 L148 80 L136 86 Z" fill={color} />
      <rect
        x="52"
        y="52"
        width="56"
        height="56"
        rx="4"
        transform="rotate(45 80 80)"
        stroke={color}
        strokeWidth="1"
      />
    </motion.svg>
  );
}

/** Self-drawing horizontal decorative rule */
export function ScrollHairline({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.3 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, ease: EASE_LUXURY }}
      className={`h-px w-full ${
        light
          ? 'bg-gradient-to-r from-transparent via-[#d5ebdd]/60 to-transparent'
          : 'bg-gradient-to-r from-transparent via-[#8ab398]/60 to-transparent'
      } ${className}`}
    />
  );
}

interface CurtainImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export function CurtainImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0.08,
}: CurtainImageProps) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 12% 0% round 20px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, delay, ease: EASE_LUXURY }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        initial={{ scale: 1.14 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.2, delay, ease: EASE_LUXURY }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  italicAccent?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const words = title.split(' ');
  return (
    <div className={isCenter ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55, ease: EASE_LUXURY }}
        className={`inline-flex items-center gap-3 mb-4 ${isCenter ? 'justify-center' : ''}`}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE_LUXURY }}
          style={{ transformOrigin: '100% 50%' }}
          className={`h-[1.5px] w-8 ${light ? 'bg-[#d5ebdd]' : 'bg-[#2f6f46]'}`}
        />
        <span
          className={`text-[11.5px] font-bold uppercase tracking-[0.22em] ${
            light ? 'text-[#d5ebdd]' : 'text-[#2f6f46]'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && (
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            style={{ transformOrigin: '0% 50%' }}
            className={`h-[1.5px] w-8 ${light ? 'bg-[#d5ebdd]' : 'bg-[#2f6f46]'}`}
          />
        )}
      </motion.div>

      <h2
        className={`font-serif text-[1.85rem] min-[400px]:text-[2.15rem] sm:text-[2.75rem] lg:text-[3.15rem] leading-[1.12] font-semibold tracking-[-0.015em] ${
          light ? 'text-[#ffffff]' : 'text-[#2f6f46]'
        }`}
      >
        {words.map((w, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] mr-[0.26em]"
          >
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.72, delay: i * 0.06, ease: EASE_LUXURY }}
            >
              {w}
            </motion.span>
          </span>
        ))}
        {italicAccent && (
          <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] pr-[0.08em]">
            <motion.span
              initial={{ y: '105%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: words.length * 0.06 + 0.04, ease: EASE_LUXURY }}
              className={`inline-block italic font-semibold ${
                light ? 'text-[#d5ebdd]' : 'text-[#327a4d]'
              }`}
            >
              {italicAccent}
            </motion.span>
          </span>
        )}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE_LUXURY }}
          className={`mt-3.5 sm:mt-4 text-[14px] sm:text-[15.8px] leading-[1.68] sm:leading-[1.72] ${
            light ? 'text-[#ffffff]/85' : 'text-[#4e5852]'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
  noComma?: boolean;
  className?: string;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  noComma = false,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const duration = 1450;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = value * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : noComma
            ? String(Math.round(current))
            : Math.round(current).toLocaleString('en-IN');
      setDisplay(formatted);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, decimals, noComma]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

export function AmbientParticles() {
  const particles = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: `${(i * 19.3 + 5) % 95}%`,
    top: `${(i * 21.7 + 9) % 88}%`,
    size: 2.5 + (i % 3),
    duration: 6 + (i % 5) * 1.5,
    delay: (i % 6) * 0.5,
  }));

  return (
    <div className="hidden sm:block absolute inset-0 overflow-hidden pointer-events-none z-[2]">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.72, 0.18, 0.65, 0],
            y: [-10, -56, -100],
            x: [0, p.id % 2 === 0 ? 16 : -16, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
          }}
          className="absolute rounded-full bg-[#d5ebdd] shadow-[0_0_12px_rgba(217,235,224,0.85)]"
        />
      ))}
    </div>
  );
}

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 260);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE_LUXURY }}
          className="fixed inset-0 z-[100] bg-[#2f6f46] flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25, ease: EASE_LUXURY }}
            className="text-center"
          >
            <div className="bg-[#ffffff] rounded-2xl px-6 py-4 shadow-2xl border border-[#d5ebdd]/40 inline-block mb-4">
              <img
                src="/images/brand/logo.webp"
                alt="Tharwani Parkglen"
                width={160}
                height={48}
                className="h-10 sm:h-12 w-auto"
              />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.34em] uppercase text-[#d5ebdd]">
              Where Family Luxury Moments Begin
            </p>
            <div className="w-44 h-[2px] mx-auto mt-4 bg-[#ffffff]/15 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.28, ease: EASE_LUXURY }}
                className="h-full w-full bg-gradient-to-r from-[#327a4d] via-[#d5ebdd] to-[#ffffff]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
