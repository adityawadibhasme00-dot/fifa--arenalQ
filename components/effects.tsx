'use client';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/* 3D tilt on hover — perspective rotateX/rotateY tracking the pointer. */
export function Tilt({
  children,
  className = '',
  intensity = 7,
  style,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: 'transform .18s ease-out', transformStyle: 'preserve-3d', ...style }}
      onMouseMove={
        reduce
          ? undefined
          : (e) => {
              const el = ref.current;
              if (!el) return;
              const r = el.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width;
              const y = (e.clientY - r.top) / r.height;
              el.style.transform = `perspective(900px) rotateX(${((y - 0.5) * -intensity).toFixed(2)}deg) rotateY(${((x - 0.5) * intensity).toFixed(2)}deg)`;
            }
      }
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      }}
    >
      {children}
    </div>
  );
}

/* Scroll parallax — drifts against scroll direction with spring smoothing. */
export function ParallaxY({
  children,
  className = '',
  amount = 24,
  style,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yRaw = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const y = useSpring(yRaw, { stiffness: 90, damping: 20, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={reduce ? style : { y, ...style }}>
      {children}
    </motion.div>
  );
}

/* Word-by-word 3D text reveal when scrolled into view. */
export function AnimatedWords({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: 22, rotateX: 45 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  );
}

/* Animated number count-up when it enters the viewport. */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const match = value.match(/^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/);
  const prefix = match?.[1] ?? '';
  const numRaw = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = parseFloat(numRaw.replace(/,/g, ''));
  const decimals = numRaw.includes('.') ? numRaw.split('.')[1].length : 0;

  const format = (n: number) =>
    `${prefix}${decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-US')}${suffix}`;

  const [display, setDisplay] = useState(() => (Number.isNaN(target) ? value : format(0)));

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    if (!inView || Number.isNaN(target)) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(format(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // format/target derived from value prop — value is stable per card
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
