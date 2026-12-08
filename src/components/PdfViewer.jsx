import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Icon } from './Icon';
import { CrossfadeStage, PdfSkeleton } from './MotionPrimitives';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

export function PdfViewer({ url, title }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const renderTaskRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [pageReady, setPageReady] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let loadedDoc = null;
    setLoading(true);
    setPageReady(false);
    setError('');
    setPdfDoc(null);
    setNumPages(0);
    setPage(1);

    const loadingTask = pdfjsLib.getDocument({ url });
    loadingTask.promise
      .then((doc) => {
        if (!active) {
          Promise.resolve(doc?.cleanup?.()).catch(() => {});
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || 'Could not load this PDF in the browser.');
        setLoading(false);
      });

    return () => {
      active = false;
      if (typeof loadingTask?.destroy === 'function') {
        Promise.resolve(loadingTask.destroy()).catch(() => {});
      }
      if (typeof loadedDoc?.cleanup === 'function') {
        Promise.resolve(loadedDoc.cleanup()).catch(() => {});
      }
    };
  }, [url]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current || !containerRef.current) return undefined;
    let active = true;

    const renderPage = async () => {
      try {
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
        }
        const pdfPage = await pdfDoc.getPage(page);
        if (!active || !canvasRef.current || !containerRef.current) return;

        const baseViewport = pdfPage.getViewport({ scale: 1 });
        const availableWidth = Math.max(260, containerRef.current.clientWidth - 24);
        const fitScale = (availableWidth / baseViewport.width) * zoom;
        const viewport = pdfPage.getViewport({ scale: fitScale });
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;
        const task = pdfPage.render({ canvasContext: context, transform, viewport });
        renderTaskRef.current = task;
        await task.promise;
        if (active) setPageReady(true);
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException' && active) {
          setError('Could not render this page.');
        }
      }
    };

    renderPage();

    const onResize = () => {
      if (active) renderPage();
    };
    window.addEventListener('resize', onResize);

    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
      renderTaskRef.current?.cancel();
    };
  }, [pdfDoc, page, zoom, expanded]);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const viewerBody = (
    <div className={`pdf-viewer-shell ${expanded ? 'is-expanded' : ''}`} role="region" aria-label={title}>
      <div className="pdf-toolbar">
        <div className="pdf-nav-group">
          <button
            type="button"
            className="button button-outline pdf-btn"
            disabled={!numPages || page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <span className="pdf-page-status">
            {numPages ? `Page ${page} of ${numPages}` : 'Loading…'}
          </span>
          <button
            type="button"
            className="button button-outline pdf-btn"
            disabled={!numPages || page >= numPages}
            onClick={() => setPage((p) => Math.min(numPages, p + 1))}
          >
            Next
          </button>
        </div>

        <div className="pdf-tools-group">
          {numPages > 1 && (
            <button
              type="button"
              className="button button-outline pdf-btn"
              onClick={() => setPage(page === numPages ? 1 : numPages)}
            >
              {page === numPages ? 'First page' : 'Answer key'}
            </button>
          )}
          <button
            type="button"
            className="button button-outline pdf-btn"
            disabled={zoom <= 0.75}
            aria-label="Zoom out"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
          >
            −
          </button>
          <span className="pdf-zoom-label">{Math.round(zoom * 100)}%</span>
          <button
            type="button"
            className="button button-outline pdf-btn"
            disabled={zoom >= 2}
            aria-label="Zoom in"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
          >
            +
          </button>
          <button
            type="button"
            className="button button-outline pdf-btn"
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Exit full view' : 'Expand'}
          </button>
        </div>
      </div>

      <div className="pdf-canvas-viewport" ref={containerRef}>
        {error && !loading ? (
          <div className="pdf-state-message">
            <p>{error}</p>
            <a className="button button-outline" href={url} target="_blank" rel="noreferrer">
              Open inline PDF view <Icon name="external" size={14} />
            </a>
          </div>
        ) : (
          <CrossfadeStage
            loading={loading || !pageReady}
            className="pdf-crossfade-stage"
            skeleton={<PdfSkeleton label={`Loading ${title} in browser…`} />}
          >
            <canvas ref={canvasRef} className="pdf-canvas" />
          </CrossfadeStage>
        )}
      </div>
    </div>
  );

  if (expanded) {
    return (
      <div className="modal-backdrop pdf-expanded-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setExpanded(false); }}>
        <section className="modal pdf-expanded-modal" role="dialog" aria-modal="true" aria-label={title}>
          <div className="modal-top">
            <span className="modal-brand"><i><Icon name="file" size={13} /></i> {title.toUpperCase()}</span>
            <button type="button" className="icon-action" onClick={() => setExpanded(false)} aria-label="Close expanded PDF view">
              <Icon name="close" />
            </button>
          </div>
          {viewerBody}
        </section>
      </div>
    );
  }

  return viewerBody;
}
