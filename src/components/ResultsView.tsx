import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Printer,
  RotateCcw,
  Share2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  generateMarkdownRoadmap,
  generateShareText,
  type AssessmentReport,
} from '../engine/scoring';
import { RadarChart } from './RadarChart';

interface ResultsViewProps {
  report: AssessmentReport;
  completedDays: number[];
  onToggleDay: (day: number) => void;
  onRetake: () => void;
}

export function ResultsView({
  report,
  completedDays,
  onToggleDay,
  onRetake,
}: ResultsViewProps) {
  const [activeWeek, setActiveWeek] = useState<number | 'all'>(1);
  const [feedback, setFeedback] = useState('');
  const [aiCoachAvailable, setAiCoachAvailable] = useState(false);
  const [aiCoachLoading, setAiCoachLoading] = useState(false);
  const [aiCoachNote, setAiCoachNote] = useState('');
  const [aiCoachError, setAiCoachError] = useState('');

  useEffect(() => {
    fetch('/api/capabilities')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.geminiCoach) setAiCoachAvailable(true);
      })
      .catch(() => {
        // Static/dev mode without server is completely fine
      });
  }, []);

  const ringRadius = 64;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference * (1 - report.overallScore / 100);

  const completionPct = Math.round((completedDays.length / 30) * 100);

  const handleCopyShare = async () => {
    const text = generateShareText(report);
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('Copied shareable AI Champion scorecard summary to clipboard.');
    } catch {
      setFeedback('Unable to access clipboard — you can print or download Markdown instead.');
    }
  };

  const handleDownloadMd = () => {
    const md = generateMarkdownRoadmap(report, completedDays);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-champion-30-day-roadmap-${report.generatedAt}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback('Downloaded your 30-day roadmap as Markdown (.md).');
  };

  const handlePrint = () => {
    setActiveWeek('all');
    setTimeout(() => window.print(), 120);
  };

  const handleGenerateCoachNote = async () => {
    setAiCoachLoading(true);
    setAiCoachError('');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 22000);
    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          userName: report.userName,
          roleLabel: report.roleLabel,
          overallScore: report.overallScore,
          archetype: report.archetype.title,
          pace: report.pace,
          superpower: report.superpower.dimension.name,
          topGaps: report.topGaps.map((g) => `${g.dimension.name} (${g.score}/100)`),
          recommendedProject: report.recommendedProject.title,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.coachingNote) {
        throw new Error(data.error || 'Unable to generate coaching note right now.');
      }
      setAiCoachNote(data.coachingNote);
    } catch (err) {
      const msg =
        err instanceof Error && err.name === 'AbortError'
          ? 'The coaching request timed out. Please try again—your full 30-day roadmap below is ready to use.'
          : 'Live AI coaching is temporarily busy. Please try again in a moment.';
      setAiCoachError(msg);
    } finally {
      window.clearTimeout(timer);
      setAiCoachLoading(false);
    }
  };

  const visibleWeeks =
    activeWeek === 'all'
      ? report.roadmap
      : report.roadmap.filter((w) => w.week === activeWeek);

  const greeting = report.userName ? `${report.userName}, you are an ` : 'Your Profile: ';

  return (
    <div className="container">
      {/* Executive Score Hero */}
      <section className="results-hero" aria-labelledby="results-archetype-heading">
        <div>
          <span className="eyebrow eyebrow--light">{report.archetype.subtitle}</span>
          <h1 id="results-archetype-heading">
            {greeting}
            {report.archetype.title}
          </h1>
          <p className="results-hero-lead">{report.archetype.narrative}</p>

          <div className="results-badges-row">
            <div className="hero-stat-chip">
              <span>Role Track</span>
              <strong>{report.roleLabel}</strong>
            </div>
            <div className="hero-stat-chip">
              <span>#1 Superpower</span>
              <strong>
                {report.superpower.dimension.shortLabel} ({report.superpower.score}/100)
              </strong>
            </div>
            <div className="hero-stat-chip">
              <span>Top Growth Lever</span>
              <strong>
                {report.topGaps[0].dimension.shortLabel} ({report.topGaps[0].score}/100)
              </strong>
            </div>
            <div className="hero-stat-chip">
              <span>Daily Sprint</span>
              <strong>{report.pace} min / day</strong>
            </div>
          </div>

          <div className="results-actions">
            <button
              type="button"
              className="btn btn-accent btn-sm"
              id="print-roadmap-btn"
              onClick={handlePrint}
            >
              <Printer size={15} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark btn-sm"
              id="download-md-btn"
              onClick={handleDownloadMd}
            >
              <Download size={15} />
              Download Markdown
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark btn-sm"
              id="copy-share-btn"
              onClick={handleCopyShare}
            >
              <Share2 size={15} />
              Copy Share Summary
            </button>
            <button
              type="button"
              className="btn btn-ghost-dark btn-sm"
              id="retake-btn"
              onClick={onRetake}
            >
              <RotateCcw size={15} />
              Retake
            </button>
          </div>
          {feedback && (
            <div className="action-feedback" role="status">
              {feedback}
            </div>
          )}
        </div>

        <div className="score-ring-wrap">
          <svg width="164" height="164" viewBox="0 0 164 164" aria-label={`Overall AI Champion Score ${report.overallScore} out of 100`}>
            <circle
              cx="82"
              cy="82"
              r={ringRadius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="12"
            />
            <circle
              cx="82"
              cy="82"
              r={ringRadius}
              fill="none"
              stroke="#E39B4B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 82 82)"
            />
            <text
              x="82"
              y="78"
              textAnchor="middle"
              fontFamily="'Newsreader', Georgia, serif"
              fontSize="40"
              fontWeight="600"
              fill="#FAF8F4"
            >
              {report.overallScore}
            </text>
            <text
              x="82"
              y="102"
              textAnchor="middle"
              fontFamily="'JetBrains Mono', monospace"
              fontSize="11"
              fill="#BFD4E4"
            >
              OUT OF 100
            </text>
          </svg>
          <span className="score-ring-label">AI Champion Index</span>
        </div>
      </section>

      {/* Radar + 6-Dimension Breakdown */}
      <section className="analytics-grid" aria-label="Competency dimension breakdown">
        <div className="panel-card">
          <span className="eyebrow">Capability Shape</span>
          <h2>Your 6-Dimension AI Profile</h2>
          <p className="panel-sub">
            Compare your current footprint across all six AI Champion pillars against the 80-point Champion target.
          </p>
          <RadarChart results={report.dimensionResults} />
        </div>

        <div className="panel-card">
          <span className="eyebrow eyebrow--amber">Targeted Diagnostic</span>
          <h2>Dimension Scores &amp; Coaching Insights</h2>
          <p className="panel-sub">
            Your 30-day roadmap prioritizes closing your two highest-leverage growth gaps while amplifying your top strength.
          </p>

          <div className="dim-bars-stack">
            {report.dimensionResults.map((d) => {
              const isTop = d.dimension.id === report.superpower.dimension.id;
              const isGap =
                d.dimension.id === report.topGaps[0].dimension.id ||
                d.dimension.id === report.topGaps[1].dimension.id;
              return (
                <div key={d.dimension.id} className="dim-bar-item">
                  <div className="dim-bar-head">
                    <div>
                      <span className="dim-bar-name">{d.dimension.name}</span>
                      {isTop && <span className="dim-bar-tag dim-bar-tag--top">Superpower</span>}
                      {!isTop && isGap && (
                        <span className="dim-bar-tag dim-bar-tag--focus">30-Day Focus</span>
                      )}
                    </div>
                    <span className="dim-bar-score">
                      {d.score}/100 &middot; {d.band}
                    </span>
                  </div>
                  <div className="dim-track">
                    <div
                      className={`dim-fill ${!isTop && isGap ? 'dim-fill--focus' : ''}`}
                      style={{ width: `${Math.max(5, d.score)}%` }}
                    />
                  </div>
                  <p className="dim-insight">{d.insight}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tiny Habit Recipe + Matched Weekend Mini-Project */}
      <section className="catalyst-grid" aria-label="Habit design and matched builder project">
        <div className="panel-card">
          <span className="eyebrow">Behavioral Catalyst &middot; BJ Fogg B=MAP</span>
          <h2>Your Personalized Tiny Habit Recipe</h2>
          <p className="panel-sub" style={{ marginBottom: 10 }}>
            Motivation rises and falls; anchored micro-habits survive even your busiest days. Practice this exact sequence every morning:
          </p>
          <div className="tiny-habit-formula">&ldquo;{report.tinyHabit.fullSentence}&rdquo;</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '10px 0 0' }}>
            <strong>Why this works:</strong> Attaching a 2-minute action to an existing daily routine eliminates willpower friction and immediately starts closing your{' '}
            <strong>{report.topGaps[0].dimension.name}</strong> gap.
          </p>
          <blockquote className="quote-strip">
            &ldquo;{report.archetype.quote}&rdquo;
            <cite>&mdash; {report.archetype.quoteAuthor}</cite>
          </blockquote>
        </div>

        <div className="panel-card">
          <span className="eyebrow eyebrow--amber">Week 2 Builder Blueprint</span>
          <h2>{report.recommendedProject.title}</h2>
          <p className="panel-sub" style={{ marginBottom: 8 }}>
            Matched to your <strong>{report.roleLabel}</strong> track and top growth focus.
          </p>
          <ul className="project-meta-list">
            <li>
              <strong>What you&rsquo;ll build:</strong> {report.recommendedProject.goal}
            </li>
            <li>
              <strong>Capability unlocked:</strong> {report.recommendedProject.skillUnlocked}
            </li>
            <li>
              <strong>Suggested workspace:</strong> {report.recommendedProject.suggestedTool}
            </li>
            <li>
              <strong>Done looks like:</strong> {report.recommendedProject.doneCriteria}
            </li>
          </ul>
          <div className="guardrail-mini">
            <ShieldAlert size={15} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} />
            <strong>Safe AI Guardrail:</strong> Build personal learning projects strictly with public or synthetic data. Use only enterprise-approved tools for any workplace data.
          </div>
        </div>
      </section>

      {/* Optional Cloud Run Live Gemini AI Coach Boost */}
      {aiCoachAvailable && (
        <section className="ai-coach-card no-print" aria-label="Optional live AI executive coach">
          <span className="eyebrow eyebrow--light">Optional Live AI Coaching Boost</span>
          <h2>Generate a Custom Motivational Coaching Note</h2>
          <p>
            This Cloud Run deployment has Gemini coaching enabled. Click below to synthesize a custom coaching letter tailored specifically to your {report.overallScore}/100 profile and {report.roleLabel} track.
          </p>
          <button
            type="button"
            className="btn btn-accent btn-sm"
            id="generate-ai-coach-btn"
            disabled={aiCoachLoading}
            onClick={handleGenerateCoachNote}
          >
            <Sparkles size={15} />
            {aiCoachLoading ? 'Crafting Your Coaching Note...' : 'Generate Custom AI Coach Note'}
          </button>
          {aiCoachError && (
            <p role="alert" style={{ marginTop: 12, color: '#F2C083', fontSize: '0.86rem' }}>
              {aiCoachError}
            </p>
          )}
          {aiCoachNote && <div className="ai-coach-output">{aiCoachNote}</div>}
        </section>
      )}

      {/* Interactive 30-Day Motivational Roadmap */}
      <section className="roadmap-section" id="roadmap" aria-labelledby="roadmap-heading">
        <div className="roadmap-head">
          <div>
            <span className="eyebrow">Explore &rarr; Learn &rarr; Build &rarr; Evaluate &rarr; Share &rarr; Repeat</span>
            <h2 id="roadmap-heading">Your Personalized 30-Day AI Champion Roadmap</h2>
          </div>

          <div className="tracker-pill no-print">
            <div className="tracker-pill-top">
              <span>30-Day Progress</span>
              <span>
                {completedDays.length} / 30 ({completionPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completionPct}%` }} />
            </div>
          </div>
        </div>

        <div className="week-tabs no-print" role="tablist" aria-label="Filter roadmap by week">
          {[1, 2, 3, 4].map((w) => (
            <button
              key={w}
              type="button"
              role="tab"
              aria-selected={activeWeek === w}
              id={`week-tab-${w}`}
              className={`week-tab ${activeWeek === w ? 'is-active' : ''}`}
              onClick={() => setActiveWeek(w)}
            >
              Week {w}
            </button>
          ))}
          <button
            type="button"
            role="tab"
            aria-selected={activeWeek === 'all'}
            id="week-tab-all"
            className={`week-tab ${activeWeek === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveWeek('all')}
          >
            All 30 Days
          </button>
        </div>

        {visibleWeeks.map((week) => (
          <div key={week.week} className="week-block">
            <div className="week-banner">
              <span className="eyebrow eyebrow--amber">
                Week {week.week} &middot; {week.daysLabel}
              </span>
              <h3>{week.theme}</h3>
              <p>
                <strong>Expected Outcome:</strong> {week.outcome}
              </p>
            </div>

            <div className="day-list">
              {week.missions.map((m) => {
                const isDone = completedDays.includes(m.day);
                return (
                  <label
                    key={m.day}
                    className={`day-item ${isDone ? 'is-done' : ''}`}
                    htmlFor={`day-check-${m.day}`}
                  >
                    <input
                      id={`day-check-${m.day}`}
                      type="checkbox"
                      className="day-checkbox"
                      checked={isDone}
                      onChange={() => onToggleDay(m.day)}
                    />
                    <div>
                      <div className="day-item-title">
                        Day {m.day}: {m.title}
                      </div>
                      <p className="day-item-desc">{m.action}</p>
                    </div>
                    <span className="day-badge">
                      {m.focusTag} &middot; ~{m.minutes}m
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Recommended Reimagined Interactive Open-Source Books */}
      <section className="panel-card" aria-labelledby="rec-books-heading">
        <span className="eyebrow">Tailored Reading &middot; Reimagined Interactive Open-Source Books</span>
        <h2 id="rec-books-heading">Recommended Next Reads From Satya Gunampalli&rsquo;s Library</h2>
        <p className="panel-sub">
          Free, open-source, web-native interactive books prioritized directly for your top growth levers ({report.topGaps[0].dimension.shortLabel} &amp; {report.topGaps[1].dimension.shortLabel}).
        </p>

        <div className="books-rec-grid">
          {report.recommendedBooks.map((book) => (
            <article key={book.id} className="book-rec-card">
              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open interactive book: ${book.title}`}
              >
                <img src={book.cover} alt={`${book.title} book cover`} width={74} height={111} />
              </a>
              <div>
                <h3>
                  <a
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit' }}
                  >
                    {book.title}
                  </a>
                </h3>
                <p>{book.whyRead}</p>
                <a
                  className="book-rec-link"
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Interactive Book <ExternalLink size={12} style={{ display: 'inline', verticalAlign: '-1px' }} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            paddingTop: 18,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Want to build an AI Champion culture across your leadership or engineering organization?
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href="https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Read Full AI Champion Guide &#8599;
            </a>
            <a
              href="https://satyagunampalli.com/#connect"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Connect With Satya Gunampalli &#8599;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
