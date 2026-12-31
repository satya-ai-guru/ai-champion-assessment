# AI Champion Compass — Skills Assessment & 30-Day Motivational Roadmap

An interactive, research-backed AI Champion competency assessment and personalized 30-day motivational roadmap web application inspired by Satya Gunampalli's essay [How to Become an AI Champion: Stop Watching, Start Building](https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html).

Designed for zero-friction deployment to **Google Cloud Run** (with zero API keys required out of the box, plus an optional live Gemini AI coaching boost via `GEMINI_API_KEY`).

---

## Research & Assessment Design

- **6 Validated AI Champion Dimensions:**
  1. **Everyday AI Fluency & Habit** — Moving from occasional Q&A to daily structured thinking and research.
  2. **Agentic Execution & Tool Mastery** — Moving beyond chat into multi-step agentic tools (Google Antigravity, Claude Code, OpenAI Codex) and curated context.
  3. **Builder Mindset & Prototyping** — Stopping spectatorship and shipping tangible prototypes without waiting for permission.
  4. **Workflow Redesign & Measurable ROI** — Auditing real friction, automating recurring tasks, and measuring verified time/quality gains.
  5. **Evaluation, Judgment & Responsible AI** — Rigorous verification, edge-case testing, and strict enterprise data security hygiene.
  6. **Multiplier Leadership & Culture** — Showing rather than telling, sharing reusable templates, and lifting colleagues.
- **Hybrid Psychometric Instrument (18 Items):** Combines **12 behaviorally anchored maturity questions** with **6 role-adapted situational judgment scenarios** tailored across 4 tracks:
  - Executive & People Leader
  - Engineer & Technical Builder
  - Product, TPM & Operations
  - Business, Strategy & Functional Professional
- **Behavioral Science 30-Day Roadmap:** Pairs BJ Fogg's **Tiny Habits (`B = MAP`)** recipe with Satya's 4-week builder sprint, generating 30 interactive day-by-day micro-missions persisted in `localStorage`, a role-matched weekend mini-project blueprint, curated interactive open-source books, and one-click **PDF Print**, **Markdown (`.md`) Download**, and **Shareable Scorecard** export.

---

## Local Development

```bash
npm install
npm run dev
```

Build and verify the production Cloud Run server locally:

```bash
npm run build
PORT=8080 npm start
# Health check: http://localhost:8080/healthz
```

---

## Deploy to Google Cloud Run

### Option 1: One-Command Source Deploy (Fastest)

```bash
gcloud config set project YOUR_GCP_PROJECT_ID
./deploy-cloud-run.sh
```

Or directly via `gcloud`:

```bash
gcloud run deploy ai-champion-assessment \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi
```

### Option 2: Enable Optional Live Gemini AI Coaching Note

The app works 100% client-side with zero API keys. To unlock the optional **"Generate Custom AI Coach Note"** button powered by Gemini on Cloud Run, attach a `GEMINI_API_KEY` secret or environment variable:

```bash
gcloud run services update ai-champion-assessment \
  --region us-central1 \
  --set-env-vars GEMINI_API_KEY=your_key_here
```

### Option 3: Google Cloud Build CI/CD

Connect this GitHub repository in Google Cloud Build using the included [`cloudbuild.yaml`](cloudbuild.yaml).

---

## Author & Companion Resources

- **Author:** Satya Gunampalli — [satyagunampalli.com](https://satyagunampalli.com/)
- **Companion Essay:** [How to Become an AI Champion: Stop Watching, Start Building](https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html)
- **Reimagined Interactive Open-Source Books:** [satyagunampalli.com/books.html](https://satyagunampalli.com/books.html)
