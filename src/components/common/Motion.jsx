import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const OPTS = { threshold: 0.15, rootMargin: '0px 0px -8% 0px' };
const EASE = [0.22, 1, 0.36, 1];

const REVEAL_VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
};

/** True once the element has scrolled into view (fires once). */
export function useInView(opts = OPTS) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true);
      return undefined;
    }
    if (!('IntersectionObserver' in window)) {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, opts);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, seen];
}

/** Smooth scroll-triggered reveal wrapper powered by Motion. variant: up | left | right | zoom. */
export default function Reveal({
  as: Tag = 'div',
  variant = 'up',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const MotionTag = typeof Tag === 'string' && motion[Tag] ? motion[Tag] : motion.div;
  const v = REVEAL_VARIANTS[variant] || REVEAL_VARIANTS.up;

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={v}
      transition={{
        duration: 0.56,
        delay: Math.min(delay, 600) / 1000,
        ease: EASE,
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/** Heading whose words glide up one by one when scrolled into view. */
export function SplitText({ text, as: Tag = 'h2', className = '', delay = 0 }) {
  const MotionTag = typeof Tag === 'string' && motion[Tag] ? motion[Tag] : motion.h2;
  const words = text.split(' ');

  return (
    <MotionTag
      aria-label={text}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
            }}
            aria-hidden="true"
          >
            <motion.span
              style={{ display: 'inline-block' }}
              variants={{
                hidden: { opacity: 0, y: '100%' },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{
                duration: 0.5,
                delay: Math.min(delay, 400) / 1000 + i * 0.045,
                ease: EASE,
              }}
            >
              {w}
            </motion.span>
          </span>{' '}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}
