import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createPyqPdfHandler } from './src/server/pyqPdf.js';

function pyqPdfDevPlugin() {
  const handlePyqPdf = createPyqPdfHandler();
  const attachMiddleware = (middlewares) => {
    middlewares.use('/api/pyq-pdf', async (req, res) => {
      try {
        const requestUrl = new URL(req.originalUrl || req.url || '/api/pyq-pdf', 'http://127.0.0.1');
        const response = await handlePyqPdf(new Request(requestUrl, { method: req.method || 'GET' }));
        res.statusCode = response.status;
        response.headers.forEach((value, key) => {
          res.setHeader(key, value);
        });
        const buffer = Buffer.from(await response.arrayBuffer());
        res.end(buffer);
      } catch {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: 'Local PDF proxy error.' }));
      }
    });
  };
  return {
    name: 'pyq-pdf-local-proxy',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), pyqPdfDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'motion-vendor': ['motion'],
          'supabase-vendor': ['@supabase/supabase-js'],
        },
      },
    },
  },
});
