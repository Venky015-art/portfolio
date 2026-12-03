# GATE ECE Hub

A responsive, installable study companion for GATE ECE 2027 preparation. The Vite/React app includes an exam countdown, study dashboard, syllabus tracker, revision-note previews, curated video links, PYQ filters, fresh mock-test sets, and a personal planner.

## Architecture and current scope

- This is a client-side React 19/Vite app with no application database or authentication provider. The optional AI tutor runs through a Netlify serverless function and is disabled until configured.
- Guest progress and preferences are stored in this browser using `localStorage`; they are not synced between devices or protected as account data.
- Syllabus completion is derived from topic check-offs or an explicitly completed subject. Dashboard counts use saved study sessions, daily-question answers, and completed practice-test attempts rather than seeded percentages.
- The subject roadmap splits the official “Networks, Signals and Systems” syllabus section into two study views. Engineering Mathematics and General Aptitude headings follow the official EC and GA syllabus PDFs linked below; numerical methods is not labelled as an official EC topic.
- The local question and generated mock sets are practice previews, not verified official GATE PYQs. Use the linked official archives for question papers and answer keys.
- Formula entries are compiled from the app's existing study-note reference material. The formula book is not a complete official formula database.

## Run locally

```powershell
npm install
npm run dev
```

Create a production bundle with `npm run build`; preview it with `npm run preview`.
`npm run dev` serves the frontend only. To run the serverless tutor route locally, use Netlify CLI (`netlify dev`) after installing/configuring that CLI.

## AI doubt assistant

The assistant sends chat requests through the Netlify Function at `/.netlify/functions/doubt-agent`; choose a concept tutor, quizzer, study planner, or exam coach. These roles use Gemini with separate instructions and private conversation histories. Create your own Gemini API key in [Google AI Studio](https://aistudio.google.com/app/apikey) and add it to Netlify as `GEMINI_API_KEY`; never expose it as a `VITE_` variable. The function defaults to `gemini-3.5-flash-lite`; set `GEMINI_MODEL` to another model ID if needed. Gemini's free-tier availability and usage limits are subject to Google's current [pricing and terms](https://ai.google.dev/gemini-api/docs/pricing).

## App behavior

- Study progress, completed subjects and topics, daily-plan check-offs, daily-question answers, bookmarks, offline-note selections, mock results, planner goals, and theme are saved in this browser using `localStorage`. Progress resumes when you return on the same browser and device.
- The home dashboard counts down to the first scheduled GATE 2027 exam day; candidates should check the official schedule for their individual paper date.
- Every mock-test start reserves a fresh question variant set, including when a previous attempt was left unfinished.
- The service worker caches the app shell and same-origin assets for offline access after the first visit. Note content is bundled with the app.
- The PYQ and mock question bank is a small, clearly labelled local preview set. The practice flow supports MCQ, MSQ, and NAT responses, question navigation/review, and saved question-by-question results; MCQ negative marking is applied without penalising MSQ/NAT. It is not a complete or verified archive of GATE questions; official question-paper and answer-key archives are linked from the app.
- Incorrect attempted mock questions are copied into the local mistake notebook; each record includes the original response and explanation, editable personal notes, resolution state, and reattempt. Due topic, formula, and mistake revisions use a 1/3/7/14/30-day schedule.
- The AI tutor posts only to the same-origin Netlify function. Set `OPENAI_API_KEY` as a Netlify server-side environment variable to enable provider calls; `OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`. The key is never part of the frontend bundle. Without the key, the endpoint responds with a setup message.
- The separate AI doubt assistant uses Gemini through `/.netlify/functions/doubt-agent`; set `GEMINI_API_KEY` on Netlify and optionally override its model with `GEMINI_MODEL`. Keep both provider keys server-side, never in a `VITE_` variable. Check each provider's current pricing and limits.
- For a custom Netlify domain not represented by the site's `URL`, set `TUTOR_ALLOWED_ORIGINS` to a comma-separated list of exact HTTPS origins.
- The tutor endpoint has input limits and origin checks, but this app has no authenticated users or durable per-user rate limiting. Do not configure a production provider key until deployment-level authentication and usage quotas/rate limits are in place.
- Profile, subject priorities, theme, reminders, formulas, tutor history, mistakes, revision queue, and test review are browser-local. There is no sign-in, cloud backup, or multi-device sync.
- The syllabus page links directly to the official GATE 2027 EC PDF and official syllabus index. Check the PDF for the authoritative topic scope.

## Netlify

`netlify.toml` builds with `npm run build`, publishes `dist`, and routes `/api/tutor` to the serverless function in `netlify/functions`. The doubt assistant is available at its same-origin `/.netlify/functions/doubt-agent` route. Pushing to the connected Git repository's `main` branch triggers a deploy only if a Netlify site is linked to that repository. This repository does not contain a Netlify site ID or deployment credentials.

Run `npm test` for Netlify tutor endpoint tests and `npm run build` for the production bundle.

## Official references

- [GATE 2027 EC syllabus PDF](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EC_GATE2027_Syllabus.pdf)
- [GATE 2027 test papers and syllabus index](https://gate2027.iitm.ac.in/exam_papers_and_syllabus)
- [GATE 2026 question papers and answer keys](https://gate2026.iitg.ac.in/QPs-answer-keys.html)
