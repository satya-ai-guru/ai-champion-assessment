import { useEffect, useState } from 'react';
import { QUESTIONS, type DailyPace, type RoleId } from './data/framework';
import {
  computeAssessmentReport,
  type AssessmentReport,
} from './engine/scoring';
import { WelcomeView } from './components/WelcomeView';
import { AssessmentView } from './components/AssessmentView';
import { ResultsView } from './components/ResultsView';

type Screen = 'welcome' | 'assessment' | 'results';

interface PersistedState {
  roleId: RoleId;
  pace: DailyPace;
  userName: string;
  answers: Record<string, number>;
  completedDays: number[];
  hasCompleted: boolean;
}

const STORAGE_KEY = 'ai_champion_compass_v1';

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        roleId: parsed.roleId ?? 'executive',
        pace: parsed.pace ?? 30,
        userName: parsed.userName ?? '',
        answers: parsed.answers ?? {},
        completedDays: Array.isArray(parsed.completedDays) ? parsed.completedDays : [],
        hasCompleted: Boolean(parsed.hasCompleted),
      };
    }
  } catch {
    // ignore storage access issues
  }
  return {
    roleId: 'executive',
    pace: 30,
    userName: '',
    answers: {},
    completedDays: [],
    hasCompleted: false,
  };
}

export default function App() {
  const initial = loadPersisted();
  const [screen, setScreen] = useState<Screen>('welcome');
  const [roleId, setRoleId] = useState<RoleId>(initial.roleId);
  const [pace, setPace] = useState<DailyPace>(initial.pace);
  const [userName, setUserName] = useState<string>(initial.userName);
  const [answers, setAnswers] = useState<Record<string, number>>(initial.answers);
  const [completedDays, setCompletedDays] = useState<number[]>(initial.completedDays);
  const [hasCompleted, setHasCompleted] = useState<boolean>(initial.hasCompleted);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        roleId,
        pace,
        userName,
        answers,
        completedDays,
        hasCompleted,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota/private-mode errors
    }
  }, [roleId, pace, userName, answers, completedDays, hasCompleted]);

  const savedProgressCount = Object.keys(answers).length;
  const savedReport: AssessmentReport | null =
    hasCompleted && savedProgressCount === QUESTIONS.length
      ? computeAssessmentReport(answers, roleId, pace, userName)
      : null;

  const handleStartFresh = () => {
    setAnswers({});
    setHasCompleted(false);
    setCurrentIndex(0);
    setScreen('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeProgress = () => {
    const firstUnanswered = QUESTIONS.findIndex((q) => !answers[q.id]);
    setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setScreen('assessment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleComplete = () => {
    setHasCompleted(true);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleDay = (day: number) => {
    setCompletedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b)
    );
  };

  const handleRetake = () => {
    setAnswers({});
    setHasCompleted(false);
    setCompletedDays([]);
    setCurrentIndex(0);
    setScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="container top-bar-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => {
              setScreen('welcome');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="AI Champion Compass Home"
          >
            <img
              src="/favicon.png"
              alt=""
              className="brand-avatar"
              width={36}
              height={36}
              aria-hidden="true"
            />
            <span>
              <span className="brand-title">AI Champion Compass</span>
              <span className="brand-sub">By Satya Gunampalli</span>
            </span>
          </button>

          <nav className="top-bar-links" aria-label="External resources">
            <a
              href="https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the Guide &#8599;
            </a>
            <a
              href="https://satyagunampalli.com/books.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Interactive Books &#8599;
            </a>
            <a
              href="https://satyagunampalli.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Profile &#8599;
            </a>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {screen === 'welcome' && (
          <WelcomeView
            roleId={roleId}
            pace={pace}
            userName={userName}
            hasSavedReport={Boolean(savedReport)}
            savedProgressCount={savedProgressCount}
            onSelectRole={setRoleId}
            onSelectPace={setPace}
            onChangeName={setUserName}
            onStartAssessment={handleStartFresh}
            onResumeProgress={handleResumeProgress}
            onViewSavedReport={() => {
              setScreen('results');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'assessment' && (
          <AssessmentView
            roleId={roleId}
            currentIndex={currentIndex}
            answers={answers}
            onAnswer={handleAnswer}
            onPrev={() => {
              setCurrentIndex((i) => Math.max(0, i - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNext={() => {
              setCurrentIndex((i) => Math.min(QUESTIONS.length - 1, i + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onComplete={handleComplete}
            onExit={() => {
              setScreen('welcome');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {screen === 'results' && savedReport && (
          <ResultsView
            report={savedReport}
            completedDays={completedDays}
            onToggleDay={handleToggleDay}
            onRetake={handleRetake}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#FAF8F4', fontFamily: 'var(--font-serif)', fontSize: '1.05rem' }}>
              AI Champion Compass
            </strong>
            <div>
              Based on Satya Gunampalli&rsquo;s <em>How to Become an AI Champion: Stop Watching, Start Building</em>
            </div>
          </div>
          <div className="footer-links">
            <a href="https://satyagunampalli.com/" target="_blank" rel="noopener noreferrer">
              satyagunampalli.com
            </a>
            <a href="https://satyagunampalli.com/books.html" target="_blank" rel="noopener noreferrer">
              Open-Source Books
            </a>
            <a href="https://satyagunampalli.com/blogs.html" target="_blank" rel="noopener noreferrer">
              Executive Blogs
            </a>
            <a href="https://www.linkedin.com/in/satyagunampalli/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
