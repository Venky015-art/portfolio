# GATE ECE Hub

A responsive, installable study companion for GATE ECE 2027 preparation. The Vite/React app includes an exam countdown, study dashboard, syllabus tracker, revision-note previews, curated video links, PYQ filters, fresh mock-test sets, and a personal planner.

## Run locally

```powershell
npm install
npm run dev
```

Create a production bundle with `npm run build`; preview it with `npm run preview`.

## AI doubt assistant

The assistant sends chat requests through the Netlify Function at `/.netlify/functions/doubt-agent`; choose a concept tutor, quizzer, study planner, or exam coach. These roles use the same FreeModel API integration with separate instructions and private conversation histories. The API key is only read by the function and must never be exposed as a `VITE_` variable. In Netlify, set `FREEMODEL_API_KEY` under the site's environment variables, then redeploy. The function uses `gpt-6-luna` by default; set `FREEMODEL_MODEL` to another model ID available to your key if needed.

## App behavior

- Study progress, completed subjects, bookmarks, offline-note selections, mock results, planner goals, and theme are saved in this browser using `localStorage`. Progress resumes when you return on the same browser and device.
- The home dashboard counts down to the first scheduled GATE 2027 exam day; candidates should check the official schedule for their individual paper date.
- Every mock-test start reserves a fresh question variant set, including when a previous attempt was left unfinished.
- The service worker caches the app shell and same-origin assets for offline access after the first visit. Note content is bundled with the app.
- The PYQ and mock question bank is a small, clearly labelled local preview set. It is not a complete or verified archive of GATE questions; official question-paper and answer-key archives are linked from the app.
- The syllabus page links directly to the official GATE 2027 EC PDF and official syllabus index. Check the PDF for the authoritative topic scope.

## Official references

- [GATE 2027 EC syllabus PDF](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EC_GATE2027_Syllabus.pdf)
- [GATE 2027 test papers and syllabus index](https://gate2027.iitm.ac.in/exam_papers_and_syllabus)
- [GATE 2026 question papers and answer keys](https://gate2026.iitg.ac.in/QPs-answer-keys.html)
