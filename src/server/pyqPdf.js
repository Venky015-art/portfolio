import { pyqPaperSets, pyqPdfUrl, pyqYears } from '../data/study.js';

const VALID_YEARS = new Set(pyqYears);

export function resolvePyqPaperParams(urlString) {
  const url = new URL(urlString, 'https://gate-ece-hub.vercel.app');
  const year = (url.searchParams.get('year') || '').trim();
  const requestedSet = (url.searchParams.get('set') || 'Main paper').trim();

  if (!VALID_YEARS.has(year)) {
    return { error: 'Select a valid GATE ECE exam year (2007–2026).', status: 400 };
  }

  const allowedSets = pyqPaperSets(year);
  if (!allowedSets.includes(requestedSet)) {
    return { error: `Invalid paper set for ${year}.`, status: 400 };
  }

  const paperSetArg = requestedSet === 'Main paper' ? '' : requestedSet;
  const slug = `gate-ece-${year}${paperSetArg ? `-${paperSetArg.toLowerCase().replaceAll(' ', '-')}` : ''}`;
  const upstreamUrl = pyqPdfUrl(year, paperSetArg);
  return { year, paperSet: requestedSet, slug, upstreamUrl };
}

export function createPyqPdfHandler(fetchImpl = fetch) {
  return async function handlePyqPdfRequest(request) {
    if (request.method !== 'GET') {
      return Response.json({ error: 'Method not allowed.' }, { status: 405 });
    }

    const resolved = resolvePyqPaperParams(request.url);
    if (resolved.error) {
      return Response.json({ error: resolved.error }, { status: resolved.status });
    }

    try {
      const upstream = await fetchImpl(resolved.upstreamUrl, {
        method: 'GET',
        headers: { Accept: 'application/pdf' },
        signal: AbortSignal.timeout(20_000),
      });

      if (!upstream.ok) {
        return Response.json(
          { error: `Could not load GATE ECE ${resolved.year} PDF (upstream ${upstream.status}).` },
          { status: upstream.status === 404 ? 404 : 502 },
        );
      }

      const contentType = upstream.headers.get('content-type') || '';
      if (!contentType.toLowerCase().includes('pdf')) {
        return Response.json(
          { error: `Upstream archive did not return a PDF for GATE ECE ${resolved.year}.` },
          { status: 502 },
        );
      }

      const headers = new Headers({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${resolved.slug}.pdf"`,
        'Cache-Control': 'public, max-age=86400, s-maxage=604800',
        'X-Content-Type-Options': 'nosniff',
      });
      const contentLength = upstream.headers.get('content-length');
      if (contentLength) headers.set('Content-Length', contentLength);

      return new Response(upstream.body, { status: 200, headers });
    } catch (error) {
      return Response.json(
        { error: error?.name === 'TimeoutError' ? 'PDF archive request timed out. Please retry.' : 'Unable to fetch the PDF right now.' },
        { status: 504 },
      );
    }
  };
}
