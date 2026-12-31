import { useEffect, useMemo } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  DIMENSIONS,
  QUESTIONS,
  ROLE_TRACKS,
  type RoleId,
} from '../data/framework';

interface AssessmentViewProps {
  roleId: RoleId;
  currentIndex: number;
  answers: Record<string, number>;
  onAnswer: (questionId: string, score: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onComplete: () => void;
  onExit: () => void;
}

export function AssessmentView({
  roleId,
  currentIndex,
  answers,
  onAnswer,
  onPrev,
  onNext,
  onComplete,
  onExit,
}: AssessmentViewProps) {
  const question = QUESTIONS[currentIndex];
  const dimension = DIMENSIONS.find((d) => d.id === question.dimension)!;
  const role = ROLE_TRACKS.find((r) => r.id === roleId)!;
  const scenario =
    question.kind === 'scenario' && question.roleScenarios
      ? question.roleScenarios[roleId]
      : null;

  const promptText = scenario ? scenario.prompt : question.prompt;
  const options = useMemo(
    () => (scenario ? scenario.options : (question.options ?? [])),
    [scenario, question.options]
  );
  const selectedScore = answers[question.id];

  const totalQuestions = QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const pct = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const isLast = currentIndex === totalQuestions - 1;

  // Keyboard shortcuts: 1-5 select answer, Enter advances when answered
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (options[idx]) {
          onAnswer(question.id, options[idx].score);
        }
      } else if (e.key === 'Enter' && selectedScore) {
        if (isLast && answeredCount === totalQuestions) onComplete();
        else if (!isLast) onNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [options, question.id, selectedScore, isLast, answeredCount, totalQuestions, onAnswer, onNext, onComplete]);

  const milestoneMessage =
    currentIndex === 6
      ? 'Great pace — one-third complete! Every honest answer makes your 30-day roadmap sharper.'
      : currentIndex === 12
        ? 'Final stretch — two-thirds complete! Your personalized AI Champion profile is coming together.'
        : null;

  return (
    <div className="container container--narrow">
      <div className="quiz-progress-header">
        <div className="quiz-progress-meta">
          <span>
            QUESTION {currentIndex + 1} OF {totalQuestions} &middot; {role.label.toUpperCase()}
          </span>
          <span>
            {answeredCount}/{totalQuestions} ANSWERED ({pct}%)
          </span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {milestoneMessage && (
        <div className="milestone-toast" role="status">
          <Sparkles size={16} color="#B45309" style={{ flexShrink: 0 }} />
          <span>{milestoneMessage}</span>
        </div>
      )}

      <section className="question-card" aria-live="polite">
        <div className="question-badges">
          <span className="eyebrow">{dimension.name}</span>
          <span
            className={`q-type-tag ${question.kind === 'scenario' ? 'q-type-tag--scenario' : ''}`}
          >
            {question.kind === 'scenario' ? `${role.label} Scenario` : 'Behavioral Benchmark'}
          </span>
        </div>

        <h2>{promptText}</h2>

        {scenario && (
          <div className="scenario-box">
            <strong>Scenario: </strong>
            {scenario.context}
          </div>
        )}

        <div className="options-stack" role="radiogroup" aria-label={promptText}>
          {options.map((opt, idx) => {
            const isSelected = selectedScore === opt.score;
            return (
              <button
                key={opt.score}
                type="button"
                role="radio"
                aria-checked={isSelected}
                id={`q-${question.id}-opt-${idx + 1}`}
                className={`option-btn ${isSelected ? 'is-selected' : ''}`}
                onClick={() => onAnswer(question.id, opt.score)}
              >
                <span className="option-key">{idx + 1}</span>
                <span className="option-text">
                  <strong>{opt.title}</strong>
                  <span>{opt.detail}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="quiz-nav-footer">
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              id="quiz-back-btn"
              onClick={currentIndex === 0 ? onExit : onPrev}
            >
              <ArrowLeft size={15} />
              {currentIndex === 0 ? 'Setup' : 'Previous'}
            </button>
          </div>

          <span className="kbd-hint">Tip: Press keys 1&ndash;5 to select, Enter to continue</span>

          {isLast ? (
            <button
              type="button"
              className="btn btn-accent"
              id="quiz-finish-btn"
              disabled={!selectedScore}
              onClick={onComplete}
            >
              <CheckCircle2 size={17} />
              Reveal Score &amp; 30-Day Roadmap
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              id="quiz-next-btn"
              disabled={!selectedScore}
              onClick={onNext}
            >
              Next Question
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
