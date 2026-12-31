import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 8080);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Cloud Run health check
app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'ai-champion-assessment' });
});

// Feature capabilities endpoint
app.get('/api/capabilities', (_req, res) => {
  res.json({
    geminiCoach: Boolean(GEMINI_API_KEY),
    model: GEMINI_MODEL,
    version: '1.0.1',
  });
});

// Optional Gemini-powered motivational coaching note (active when GEMINI_API_KEY is configured in Cloud Run)
app.post('/api/coach', async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(501).json({ error: 'Gemini coaching is not enabled on this deployment.' });
  }

  const {
    userName = '',
    roleLabel = 'Professional',
    overallScore = 50,
    archetype = 'Emerging AI Builder',
    pace = 30,
    superpower = '',
    topGaps = [],
    recommendedProject = '',
  } = req.body || {};

  const safeName = String(userName).slice(0, 40);
  const prompt = [
    'You are an encouraging, pragmatic AI Transformation coach writing in the grounded voice of Satya Gunampalli ("Stop watching, start building").',
    `Write a concise, motivating 3-paragraph personal coaching note (180–220 words) for ${safeName || 'this builder'}.`,
    `Profile: Role Track = ${roleLabel}; AI Champion Score = ${overallScore}/100 (${archetype}); Daily Commitment = ${pace} min/day; Top Strength = ${superpower}; Top 2 Growth Levers = ${Array.isArray(topGaps) ? topGaps.join(', ') : ''}; Matched Weekend Project = ${recommendedProject}.`,
    'Include: (1) genuine recognition of their current strength, (2) one concrete mindset shift to close their top growth lever over the next 30 days, and (3) a warm closing challenge to ship their prototype and share it with one colleague.',
    'Keep it plain text (no markdown headers or asterisks), practical, inspiring, and free of corporate buzzwords.',
  ].join('\n');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 700 },
      }),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: `Upstream Gemini error (${upstream.status}).` });
    }

    const data = await upstream.json();
    const coachingNote =
      data?.candidates?.[0]?.content?.parts
        ?.filter((p) => !p.thought && typeof p.text === 'string')
        .map((p) => p.text)
        .join('')
        .trim() || '';

    if (!coachingNote) {
      return res.status(502).json({ error: 'Empty coaching response returned.' });
    }

    return res.json({ coachingNote });
  } catch (err) {
    const isAbort = err && typeof err === 'object' && 'name' in err && err.name === 'AbortError';
    return res.status(isAbort ? 504 : 500).json({
      error: isAbort ? 'Coaching request timed out. Please try again.' : 'Unable to generate coaching note.',
    });
  } finally {
    clearTimeout(timer);
  }
});

// Serve built Vite static assets
app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), {
    immutable: true,
    maxAge: '1y',
  })
);
app.use(express.static(distDir, { maxAge: '1h' }));

// SPA fallback
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Champion Compass listening on http://0.0.0.0:${PORT}`);
});
