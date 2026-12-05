# GATE ECE Hub

A responsive, installable study companion for GATE ECE 2027 preparation. The Vite/React app includes a study dashboard, syllabus tracker, revision-note previews, curated video links, PYQ filters, mock-test flow, and a personal planner.

## Architecture and current scope

- This is a React 19/Vite app. Study progress stays in browser storage for guests and syncs through Supabase Auth and Postgres after a student signs in and the project environment is configured. The optional AI tutor runs through a serverless function and is disabled until configured.
- Each signed-in user has a separate progress record. Supabase row-level security restricts reads and writes to that account. The browser keeps a local copy for offline use; guests are not synced between devices.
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
`npm run dev` serves the frontend only. To run serverless tutor routes locally, use the corresponding platform CLI (`netlify dev` or `vercel dev`) after installing and authenticating it.

## App behavior

- Study progress, completed subjects and topics, daily-plan check-offs, daily-question answers, bookmarks, offline-note selections, mock results, planner goals, tutor history, and profile preferences are saved locally. When signed in, the progress record syncs to that user’s Supabase account and restores on another device. Theme choice remains local to each browser.
- The service worker caches the app shell and same-origin assets for offline access after the first visit. Note content is bundled with the app.
- The PYQ and mock question bank is a small, clearly labelled local preview set. The practice flow supports MCQ, MSQ, and NAT responses, question navigation/review, and saved question-by-question results; MCQ negative marking is applied without penalising MSQ/NAT. It is not a complete or verified archive of GATE questions; official question-paper and answer-key archives are linked from the app.
- Incorrect attempted mock questions are copied into the local mistake notebook; each record includes the original response and explanation, editable personal notes, resolution state, and reattempt. Due topic, formula, and mistake revisions use a 1/3/7/14/30-day schedule.
- The AI tutor posts to a same-origin serverless route on either host. The Gemini key is read server-side and is never part of the frontend bundle. Set `GEMINI_API_KEY` in the host's function/runtime environment; a Netlify variable does not transfer to Vercel.
- The tutor validates origins, payload size, message formats, and image types. Netlify applies an 8-request-per-minute platform rate limit by IP and domain. Vercel applies an 8-request-per-minute per-function-instance limit; use Vercel Firewall for a shared limit across instances.
- For a custom domain that is not automatically recognized by the host, set `TUTOR_ALLOWED_ORIGINS` to a comma-separated list of exact HTTPS origins.
- Profile, subject priorities, reminders, formulas, tutor history, mistakes, revision queue, and test review are included in account sync. If Supabase is not configured, the account panel explains the one-time setup and progress remains available locally.
- The syllabus page links directly to the official GATE 2027 EC PDF and official syllabus index. Check the PDF for the authoritative topic scope.

## Netlify

`netlify.toml` builds with `npm run build`, publishes `dist`, and routes `/api/tutor` to the serverless function in `netlify/functions`. Pushing to the connected Git repository's `main` branch triggers a deploy only if a Netlify site is linked to that repository. This repository does not contain a Netlify site ID or deployment credentials.

## Vercel

`vercel.json` uses `npm run build` and publishes `dist`. Vercel detects `api/tutor.ts` as the `/api/tutor` serverless function. Add `GEMINI_API_KEY` to the Vercel project's environment variables for Production and Preview, then redeploy. The repository can be imported from GitHub to enable automatic deployments on pushes. This workspace does not have a Vercel CLI login or deployment token configured.

## Supabase account sync

1. Create a Supabase project and enable Email authentication.
2. In the Supabase SQL Editor, run [`supabase/migrations/20261206000000_create_study_progress.sql`](supabase/migrations/20261206000000_create_study_progress.sql). It creates the per-user progress table and row-level security policies.
3. Copy `.env.example` to `.env.local` for local development. Set `VITE_SUPABASE_URL` to the project URL and `VITE_SUPABASE_ANON_KEY` to the project's publishable/anon key.
4. Add those same two variables to the Vercel project for Production and Preview, then redeploy. Set the Supabase Auth Site URL to `https://gate-ece-hub.vercel.app` and allow the same URL in Auth redirect settings.
5. Students can create an account or sign in from the app header. On the first sign-in, existing guest progress is copied into that account if it has no saved progress yet. Later sign-ins restore that account's latest record.

Only the publishable/anon key belongs in the frontend. Never put a Supabase service-role key in a `VITE_` variable; row-level security is the access control for browser requests.

Run `npm test` to check both platform tutor handlers and `npm run build` to create the frontend production bundle.

## Official references

- [GATE 2027 EC syllabus PDF](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EC_GATE2027_Syllabus.pdf)
- [GATE 2027 test papers and syllabus index](https://gate2027.iitm.ac.in/exam_papers_and_syllabus)
- [GATE 2026 question papers and answer keys](https://gate2026.iitg.ac.in/QPs-answer-keys.html)
