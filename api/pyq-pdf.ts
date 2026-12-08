import { createPyqPdfHandler } from '../src/server/pyqPdf.js';

const handlePyqPdf = createPyqPdfHandler();

export default {
  async fetch(request: Request) {
    return handlePyqPdf(request);
  },
};
