import { useEffect, useRef, useState } from 'react';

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
  const [showSkeleton, setShowSkeleton] = useState(loading);

  useEffect(() => {
    if (loading) {
      setShowSkeleton(true);
      return undefined;
    }
    const timer = window.setTimeout(() => setShowSkeleton(false), 240);
    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <div className={`crossfade-stage ${loading ? 'is-loading' : 'is-ready'} ${className}`.trim()}>
      <div className="crossfade-content" aria-busy={loading}>
        {children}
      </div>
      {showSkeleton && (
        <div className={`crossfade-skeleton ${loading ? 'is-visible' : 'is-leaving'}`} aria-hidden={!loading}>
          {skeleton}
        </div>
      )}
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
