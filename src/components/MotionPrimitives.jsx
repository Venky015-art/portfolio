import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion } from 'motion/react';

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];
export const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 };
export const SPRING_GENTLE = { type: 'spring', stiffness: 300, damping: 28 };
export const VIEWPORT_ONCE = { once: true, amount: 0.15 };

export function SplitMaskLine({ children, delay = 0, className = '' }) {
  return (
    <span className={`split-mask ${className}`.trim()}>
      <motion.span
        className="split-mask-inner"
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.48, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function AnimatedCounter({ value, suffix = '' }) {
  const numeric = typeof value === 'number' ? value : Number.parseInt(String(value), 10);
  const isNumeric = Number.isFinite(numeric) && /^\d+$/.test(String(value).replace(suffix, '').trim());
  const [display, setDisplay] = useState(isNumeric ? numeric : value);
  const prevRef = useRef(isNumeric ? 0 : value);

  useEffect(() => {
    if (!isNumeric) {
      setDisplay(value);
      return undefined;
    }
    const start = typeof prevRef.current === 'number' ? prevRef.current : 0;
    const controls = animate(start, numeric, {
      duration: 0.55,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    prevRef.current = numeric;
    return () => controls.stop();
  }, [isNumeric, numeric, value]);

  if (!isNumeric) return value;
  return `${display}${suffix}`;
}

export function AnimatedProgressBar({ percent, className = '', vertical = false }) {
  const clamped = Math.max(0, Math.min(100, percent || 0));
  return (
    <motion.i
      className={className}
      initial={vertical ? { height: '0%' } : { width: '0%' }}
      animate={vertical ? { height: `${clamped}%` } : { width: `${clamped}%` }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
    />
  );
}

export function MotionAccordion({ summary, children, className = '', defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`motion-accordion ${open ? 'is-open' : ''} ${className}`.trim()}>
      <button
        type="button"
        className="motion-accordion-trigger"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="motion-accordion-summary">{summary}</span>
        <motion.span
          className="motion-accordion-chevron"
          animate={{ rotate: open ? 45 : 0 }}
          transition={SPRING_SNAPPY}
          aria-hidden="true"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="motion-accordion-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            <div className="motion-accordion-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AutoHeight({ children, className = '' }) {
  const innerRef = useRef(null);
  const [height, setHeight] = useState('auto');
  const mountedRef = useRef(false);

  useEffect(() => {
    const node = innerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return undefined;

    let rafId = 0;
    const observer = new ResizeObserver((entries) => {
      const nextHeight = Math.ceil(entries[0]?.contentRect?.height ?? node.offsetHeight);
      if (!mountedRef.current) {
        mountedRef.current = true;
        setHeight(`${nextHeight}px`);
        return;
      }
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setHeight(`${nextHeight}px`);
      });
    });

    observer.observe(node);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`auto-height-shell ${className}`.trim()} style={{ height }}>
      <div ref={innerRef} className="auto-height-inner">
        {children}
      </div>
    </div>
  );
}

export function CrossfadeStage({ loading, skeleton, children, className = '' }) {
  return (
    <div className={`crossfade-stage ${loading ? 'is-loading' : 'is-ready'} ${className}`.trim()}>
      <motion.div
        className="crossfade-content"
        aria-busy={loading}
        animate={{ opacity: loading ? 0 : 1, scale: loading ? 0.992 : 1 }}
        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="crossfade-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            aria-hidden="true"
          >
            {skeleton}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PdfSkeleton({ label = 'Loading PDF in browser…' }) {
  return (
    <div className="pdf-skeleton" aria-label={label}>
      <div className="pdf-skeleton-page">
        <span className="skeleton-line w-40" />
        <span className="skeleton-line w-75 h-lg" />
        <span className="skeleton-line w-55" />
        <div className="pdf-skeleton-cards">
          <span className="skeleton-block" />
          <span className="skeleton-block" />
          <span className="skeleton-block" />
        </div>
        <span className="skeleton-line w-90" />
        <span className="skeleton-line w-85" />
        <span className="skeleton-line w-65" />
      </div>
    </div>
  );
}
