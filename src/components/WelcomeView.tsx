import {
  ArrowRight,
  Briefcase,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DIMENSIONS,
  ROLE_TRACKS,
  type DailyPace,
  type RoleId,
} from '../data/framework';

interface WelcomeViewProps {
  roleId: RoleId;
  pace: DailyPace;
  userName: string;
  hasSavedReport: boolean;
  savedProgressCount: number;
  onSelectRole: (role: RoleId) => void;
  onSelectPace: (pace: DailyPace) => void;
  onChangeName: (name: string) => void;
  onStartAssessment: () => void;
  onResumeProgress: () => void;
  onViewSavedReport: () => void;
}

const ROLE_ICONS: Record<RoleId, typeof Compass> = {
  executive: Users,
  engineer: Code2,
  product: Layers,
  business: Briefcase,
};

export function WelcomeView({
  roleId,
  pace,
  userName,
  hasSavedReport,
  savedProgressCount,
  onSelectRole,
  onSelectPace,
  onChangeName,
  onStartAssessment,
  onResumeProgress,
  onViewSavedReport,
}: WelcomeViewProps) {
  return (
    <div className="container">
      {/* Hero */}
      <section className="welcome-hero">
        <div>
          <span className="eyebrow">AI Champion Skills Assessment &amp; 30-Day Roadmap</span>
          <h1>
            Stop Watching AI Happen. Measure Your Edge and <em>Start Building</em>.
          </h1>
          <p className="welcome-lead">
            Take a 6-minute, research-backed assessment across six core AI Champion capabilities—mixing real behavioral benchmarks with scenarios tailored to your role. Receive an instant executive scorecard and a day-by-day 30-day motivational roadmap.
          </p>

          <div className="welcome-metrics">
            <div>
              <span className="welcome-metric-val">6 Pillars</span>
              <span className="welcome-metric-lbl">Habit to Multiplier impact</span>
            </div>
            <div>
              <span className="welcome-metric-val">18 Items</span>
              <span className="welcome-metric-lbl">Behavioral + role scenarios</span>
            </div>
            <div>
              <span className="welcome-metric-val">30 Days</span>
              <span className="welcome-metric-lbl">Interactive action roadmap</span>
            </div>
          </div>
        </div>

        <figure className="hero-art-frame" style={{ margin: 0 }}>
          <img
            src="/images/compass-hero.jpg"
            alt="Precision brass astrolabe compass over architectural blueprints representing six dimensions of AI Champion mastery"
            width={720}
            height={450}
          />
          <figcaption className="hero-art-caption">
            <span>
              <strong>Inspired by Satya Gunampalli</strong> &middot;{' '}
              <em>How to Become an AI Champion</em>
            </span>
            <a
              href="https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#F2C083', fontWeight: 600, whiteSpace: 'nowrap' }}
            >
              Read Essay &#8599;
            </a>
          </figcaption>
        </figure>
      </section>

      {/* Returning User Banner */}
      {(hasSavedReport || savedProgressCount > 0) && (
        <div className="resume-banner" role="region" aria-label="Saved assessment progress">
          <div className="resume-banner-text">
            <strong>
              {hasSavedReport
                ? 'Welcome back — your latest AI Champion Scorecard & 30-Day Roadmap are saved on this device.'
                : `You have ${savedProgressCount} of 18 answers saved from your previous session.`}
            </strong>
            <span>Pick up right where you left off, or configure a fresh assessment below.</span>
          </div>
          <div className="resume-banner-actions">
            {hasSavedReport ? (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                id="resume-report-btn"
                onClick={onViewSavedReport}
              >
                Open My 30-Day Roadmap
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                id="resume-quiz-btn"
                onClick={onResumeProgress}
              >
                Resume Assessment ({savedProgressCount}/18)
              </button>
            )}
          </div>
        </div>
      )}

      {/* Personalization Setup Panel */}
      <section className="setup-panel" aria-labelledby="setup-heading">
        <div className="setup-step">
          <div className="setup-step-head">
            <div>
              <span className="eyebrow">Step 1 of 2 &middot; Role-Adapted Scenarios</span>
              <h2 id="setup-heading">Choose the Role Track Closest to Your Work</h2>
            </div>
          </div>

          <div className="role-grid" role="radiogroup" aria-label="Select your role track">
            {ROLE_TRACKS.map((track) => {
              const Icon = ROLE_ICONS[track.id];
              const selected = roleId === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  id={`role-${track.id}`}
                  className={`role-card ${selected ? 'is-selected' : ''}`}
                  onClick={() => onSelectRole(track.id)}
                >
                  <div className="role-card-top">
                    <span className="role-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    {selected && <span className="role-check">Selected</span>}
                  </div>
                  <h3>{track.label}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                    {track.subtitle}
                  </p>
                  <p>{track.audienceHint}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="setup-step">
          <div className="setup-two-col">
            <div>
              <div className="setup-step-head" style={{ marginBottom: 10 }}>
                <div>
                  <span className="eyebrow eyebrow--amber">Step 2 of 2 &middot; Roadmap Cadence</span>
                  <h2 style={{ fontSize: '1.22rem' }}>Daily Builder Commitment</h2>
                </div>
              </div>
              <div className="pace-options" role="radiogroup" aria-label="Daily time commitment">
                {[
                  { val: 15 as DailyPace, label: '15 min / day', desc: 'Micro-habit starter' },
                  { val: 30 as DailyPace, label: '30 min / day', desc: 'Recommended sprint' },
                  { val: 60 as DailyPace, label: '60 min / day', desc: 'Accelerated builder' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    role="radio"
                    aria-checked={pace === opt.val}
                    id={`pace-${opt.val}`}
                    className={`pace-btn ${pace === opt.val ? 'is-selected' : ''}`}
                    onClick={() => onSelectPace(opt.val)}
                  >
                    <strong>{opt.label}</strong>
                    <span>{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="name-input-wrap">
              <label htmlFor="user-first-name">First Name (Optional — for your printable roadmap)</label>
              <input
                id="user-first-name"
                className="name-input"
                type="text"
                maxLength={40}
                placeholder="e.g., Alex"
                value={userName}
                onChange={(e) => onChangeName(e.target.value)}
              />
              <span className="name-hint">
                Stays strictly in your browser. Zero account, email, or login required.
              </span>
            </div>
          </div>
        </div>

        <div className="setup-footer">
          <span className="setup-privacy-note">
            <ShieldCheck size={17} color="#1F6E6E" />
            100% private &amp; browser-local. Instant PDF &amp; Markdown export at the end.
          </span>
          <button
            type="button"
            className="btn btn-primary"
            id="start-assessment-btn"
            onClick={onStartAssessment}
          >
            Start 18-Question Assessment
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* Six Dimensions Preview */}
      <section className="dimensions-preview" aria-labelledby="dims-heading">
        <span className="eyebrow">What You Will Measure</span>
        <h2 id="dims-heading" style={{ fontSize: '1.65rem', marginTop: 6 }}>
          Six Validated Dimensions of an AI Champion
        </h2>

        <div className="dimensions-preview-grid">
          {DIMENSIONS.map((dim, i) => (
            <article key={dim.id} className="dim-preview-card">
              <span className="eyebrow eyebrow--amber">0{i + 1} / {dim.shortLabel}</span>
              <h3>{dim.name}</h3>
              <p>{dim.tagline}</p>
            </article>
          ))}
        </div>

        <details className="methodology-details">
          <summary>
            <Sparkles size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            Research Methodology: Why This Assessment Uses Behavioral Anchors, Scenarios &amp; Tiny Habits
          </summary>
          <p>
            Pure self-report Likert quizzes ("Strongly Agree / Disagree") frequently overstate capability because respondents grade intentions rather than habits. This instrument pairs <strong>12 behaviorally anchored maturity items</strong> with <strong>6 role-adapted situational judgment scenarios</strong> grounded in workplace Generative AI Literacy research (ability–motivation–opportunity &amp; creative self-efficacy), enterprise AI maturity models, and Satya Gunampalli&rsquo;s <em>How to Become an AI Champion</em> framework. Your 30-day roadmap applies Stanford behavior scientist BJ Fogg&rsquo;s <strong>Tiny Habits (B=MAP)</strong> recipe and deliberate practice sprints so new builder behaviors stick even on your busiest weeks.
          </p>
        </details>
      </section>
    </div>
  );
}
