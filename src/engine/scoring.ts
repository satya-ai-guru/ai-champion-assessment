import {
  ARCHETYPES,
  DIMENSIONS,
  INTERACTIVE_BOOKS,
  QUESTIONS,
  ROLE_TRACKS,
  WEEKEND_PROJECTS,
  type ArchetypeDef,
  type DailyPace,
  type DimensionDef,
  type DimensionId,
  type InteractiveBook,
  type RoleId,
  type WeekendProject,
} from '../data/framework';

export interface DimensionResult {
  dimension: DimensionDef;
  score: number; // 0-100
  rawAverage: number; // 1-5
  band: 'Foundation' | 'Developing' | 'Proficient' | 'Champion';
  insight: string;
}

export interface DayMission {
  day: number;
  title: string;
  action: string;
  focusTag: string;
  minutes: number;
}

export interface WeekPlan {
  week: number;
  daysLabel: string;
  theme: string;
  outcome: string;
  missions: DayMission[];
}

export interface TinyHabitRecipe {
  anchor: string;
  microAction: string;
  celebration: string;
  fullSentence: string;
}

export interface AssessmentReport {
  overallScore: number;
  archetype: ArchetypeDef;
  roleId: RoleId;
  roleLabel: string;
  pace: DailyPace;
  userName: string;
  dimensionResults: DimensionResult[];
  superpower: DimensionResult;
  topGaps: [DimensionResult, DimensionResult];
  tinyHabit: TinyHabitRecipe;
  recommendedProject: WeekendProject;
  roadmap: WeekPlan[];
  recommendedBooks: InteractiveBook[];
  generatedAt: string;
}

const MICRO_HABITS_BY_GAP: Record<DimensionId, string> = {
  habit:
    'open my AI assistant and ask one structured framing question about my single most important decision today',
  agentic:
    'give my chosen agentic tool one small bounded task with explicit context and output format instead of typing a one-line prompt',
  builder:
    'spend 2 minutes advancing one tiny step on my personal prototype (a screen, rule, or test case) without waiting for perfection',
  workflow:
    'log one repetitive friction point from today and note how many minutes it took so I can automate the highest-value chore first',
  judgment:
    'verify two claims or edge cases from my latest AI output against primary facts before sharing it anywhere',
  multiplier:
    'save one clean prompt, lesson learned, or quick screenshot that I can share with a teammate at the end of the week',
};

const ROLE_PROJECT_TWIST: Record<RoleId, string> = {
  executive: 'Keep it executive-ready—a 3-minute live walkthrough beats a 20-slide deck.',
  engineer: 'Add one deterministic verification check or test harness so quality scales with speed.',
  product: 'Tie it to a real user friction point and crisp acceptance criteria.',
  business: 'Keep it zero-code, plain English, and immediately usable by a non-technical teammate.',
};

function getBand(score: number): DimensionResult['band'] {
  if (score >= 82) return 'Champion';
  if (score >= 64) return 'Proficient';
  if (score >= 42) return 'Developing';
  return 'Foundation';
}

function pickRecommendedProject(
  roleId: RoleId,
  topGaps: [DimensionResult, DimensionResult]
): WeekendProject {
  const gapIds = new Set([topGaps[0].dimension.id, topGaps[1].dimension.id]);
  let best = WEEKEND_PROJECTS[0];
  let bestScore = -1;

  for (const project of WEEKEND_PROJECTS) {
    let s = 0;
    if (project.roles.includes(roleId)) s += 3;
    if (project.roles[0] === roleId) s += 1;
    for (const d of project.targetDimensions) {
      if (d === topGaps[0].dimension.id) s += 4;
      else if (gapIds.has(d)) s += 2;
    }
    if (s > bestScore) {
      bestScore = s;
      best = project;
    }
  }
  return best;
}

function pickRecommendedBooks(
  roleId: RoleId,
  topGaps: [DimensionResult, DimensionResult]
): InteractiveBook[] {
  const ranked = [...INTERACTIVE_BOOKS].sort((a, b) => {
    const scoreBook = (book: InteractiveBook) => {
      let s = 0;
      if (book.dimensions.includes(topGaps[0].dimension.id)) s += 5;
      if (book.dimensions.includes(topGaps[1].dimension.id)) s += 3;
      if (book.roles.includes(roleId)) s += 2;
      if (book.roles[0] === roleId) s += 1;
      return s;
    };
    return scoreBook(b) - scoreBook(a);
  });
  return ranked.slice(0, 4);
}

function build30DayRoadmap(
  roleId: RoleId,
  pace: DailyPace,
  superpower: DimensionResult,
  topGaps: [DimensionResult, DimensionResult],
  project: WeekendProject
): WeekPlan[] {
  const gap1 = topGaps[0].dimension;
  const gap2 = topGaps[1].dimension;
  const roleNote = ROLE_PROJECT_TWIST[roleId];

  const roleWorkflowExamples: Record<RoleId, string> = {
    executive: 'weekly leadership prep, board Q&A red-teaming, or memo synthesis',
    engineer: 'PR/CI failure triage, test generation, or incident runbook drafting',
    product: 'customer feedback clustering, PRD-to-prototype creation, or weekly status synthesis',
    business: 'recurring Monday reporting, client briefing prep, or team onboarding FAQs',
  };

  const roleAgentTool: Record<RoleId, string> = {
    executive: 'Gemini Canvas, Claude Artifacts, or Google Antigravity',
    engineer: 'Google Antigravity, Claude Code, or OpenAI Codex',
    product: 'Google Antigravity, Claude Artifacts, or Gemini',
    business: 'Gemini, Claude Artifacts, or an enterprise-approved AI workspace',
  };

  const week1: WeekPlan = {
    week: 1,
    daysLabel: 'Days 1–7',
    theme: 'Build Daily Fluency & Strengthen Your #1 Growth Lever',
    outcome: `Daily AI habit locked in + hands-on confidence in ${gap1.shortLabel} and an agentic tool.`,
    missions: [
      {
        day: 1,
        title: 'Set Up Your Personal AI Sandbox & Builder Log',
        action:
          'Confirm a personal account on ChatGPT, Claude, or Gemini for non-sensitive learning, plus verify which tools are enterprise-approved at work. Start a simple 30-day Builder Log note.',
        focusTag: 'Foundation',
        minutes: pace,
      },
      {
        day: 2,
        title: 'Audit Your Weekly Friction List',
        action: `List 5 repetitive weekly tasks (e.g., ${roleWorkflowExamples[roleId]}) and write down roughly how many minutes each currently consumes.`,
        focusTag: 'Workflow ROI',
        minutes: pace,
      },
      {
        day: 3,
        title: 'Practice Structured Context Framing',
        action:
          'Take one real non-sensitive problem and write a 4-part brief (Role, Goal, Constraints, Good Example) before prompting. Compare the output quality against a quick one-line prompt.',
        focusTag: gap1.shortLabel,
        minutes: pace,
      },
      {
        day: 4,
        title: 'Use AI as a Critical Red-Team Partner',
        action:
          'Feed an idea or draft plan into AI and ask: "Act as a constructive skeptic—list the top 5 flaws, hidden assumptions, and missing perspectives."',
        focusTag: 'Trust & Evals',
        minutes: pace,
      },
      {
        day: 5,
        title: 'Step Beyond Chat Into One Agentic Tool',
        action: `Open ${roleAgentTool[roleId]} and run your first multi-step task (creating a clean formatted artifact, checklist, or interactive HTML snippet—not just chat text).`,
        focusTag: 'Agentic Craft',
        minutes: pace,
      },
      {
        day: 6,
        title: 'Create Your Personal Context Card',
        action:
          'Write a reusable 15-line profile of your role, communication style, quality standards, and preferred output formats so you never start from scratch again.',
        focusTag: 'Daily Habit',
        minutes: pace,
      },
      {
        day: 7,
        title: 'Week 1 Reflection & Confidence Check',
        action: `Review your Builder Log: highlight 2 moments AI genuinely elevated your thinking this week and pick your exact target for Week 2’s prototype (${project.title}).`,
        focusTag: 'Flywheel Review',
        minutes: Math.min(pace, 20),
      },
    ],
  };

  const week2: WeekPlan = {
    week: 2,
    daysLabel: 'Days 8–14',
    theme: `Develop the Builder Mindset: Ship "${project.title}"`,
    outcome: `A tangible, working prototype you built hands-on—closing your ${gap1.shortLabel} & ${gap2.shortLabel} gaps.`,
    missions: [
      {
        day: 8,
        title: 'Write a 1-Page Builder Spec (No Code Needed)',
        action: `Define who "${project.title}" helps, its 3 must-have capabilities, and what "done" looks like: ${project.doneCriteria}`,
        focusTag: 'Builder Mindset',
        minutes: pace,
      },
      {
        day: 9,
        title: 'Generate Version 0.1 With an Agentic Tool',
        action: `Use ${project.suggestedTool} with synthetic/public data to build a rough working first draft in one focused session. Aim for working, not pretty.`,
        focusTag: 'Agentic Craft',
        minutes: pace,
      },
      {
        day: 10,
        title: 'Stress-Test Edge Cases & Quality',
        action:
          'Try to break your v0.1 prototype with 5 messy, realistic inputs. Log every inaccuracy, hallucination, or awkward step.',
        focusTag: 'Trust & Evals',
        minutes: pace,
      },
      {
        day: 11,
        title: 'Iterate to Version 0.2 Using Real Feedback',
        action: `Feed your Day 10 failure list back into the agent to tighten accuracy, clarity, and UX. ${roleNote}`,
        focusTag: 'Builder Mindset',
        minutes: pace,
      },
      {
        day: 12,
        title: 'Add a Simple Verification Rubric',
        action:
          'Create a 3-point checklist that confirms every output from your prototype meets your quality standard before anyone relies on it.',
        focusTag: gap2.shortLabel,
        minutes: pace,
      },
      {
        day: 13,
        title: 'Polish & Document a 60-Second Walkthrough',
        action:
          'Write 4 clear bullet points explaining the problem solved, how it works, what failed on try #1, and what you learned building it.',
        focusTag: 'Multiplier',
        minutes: pace,
      },
      {
        day: 14,
        title: 'Celebrate Shipping! Week 2 Milestone',
        action:
          'Save a screenshot or live link in your Builder Log. You just crossed from AI spectator to AI builder—take 5 minutes to celebrate the proof you created.',
        focusTag: 'Flywheel Review',
        minutes: Math.min(pace, 20),
      },
    ],
  };

  const week3: WeekPlan = {
    week: 3,
    daysLabel: 'Days 15–21',
    theme: 'Redesign One High-Friction Workflow & Measure Real ROI',
    outcome: 'One repeatable workflow saving 30+ minutes/day (or 2+ hours/week) with verified quality.',
    missions: [
      {
        day: 15,
        title: 'Select One Target Workflow & Capture Baseline',
        action: `Pick the #1 repetitive task from your Day 2 audit (${roleWorkflowExamples[roleId]}). Record its exact baseline time and pain points before touching AI.`,
        focusTag: 'Workflow ROI',
        minutes: pace,
      },
      {
        day: 16,
        title: 'Verify Enterprise Security & Privacy Guardrails',
        action:
          'Confirm you are using enterprise-approved tools for any work data (or strictly sanitized/synthetic structure if practicing externally). Zero confidential data leakage.',
        focusTag: 'Trust & Evals',
        minutes: pace,
      },
      {
        day: 17,
        title: 'Map Inputs, Steps, Checks & Outputs',
        action:
          'Sketch the workflow in 4 boxes (Inputs → AI-Assisted Processing → Human Verification Gate → Final Output) so it becomes repeatable rather than a lucky one-off.',
        focusTag: 'Workflow ROI',
        minutes: pace,
      },
      {
        day: 18,
        title: 'Run Live Workflow Trial #1',
        action:
          'Execute the redesigned workflow on real work (within approved tools). Time yourself honestly from start to final verified output.',
        focusTag: 'Agentic Craft',
        minutes: pace,
      },
      {
        day: 19,
        title: 'Refine Context & Eliminate Remaining Rework',
        action:
          'Notice where you had to heavily edit the AI’s output on Day 18. Add 2 explicit examples or constraints to your template to cut manual cleanup in half.',
        focusTag: gap1.shortLabel,
        minutes: pace,
      },
      {
        day: 20,
        title: 'Run Trial #2 & Quantify Your ROI',
        action:
          'Run the refined workflow again and log concrete numbers: baseline minutes vs. new minutes, quality score (1–5), and projected monthly hours recovered.',
        focusTag: 'Workflow ROI',
        minutes: pace,
      },
      {
        day: 21,
        title: 'Package as a Clean Reusable Playbook',
        action:
          'Turn your working workflow into a clean 1-page template (inputs, prompt/agent steps, safety check) so a colleague could run it without guessing.',
        focusTag: 'Multiplier',
        minutes: pace,
      },
    ],
  };

  const week4: WeekPlan = {
    week: 4,
    daysLabel: 'Days 22–30',
    theme: 'Become a Multiplier & Lock In Your Compounding Flywheel',
    outcome: 'Live peer demo completed, 2–3 colleagues enabled, and your next 60-day leadership leap scoped.',
    missions: [
      {
        day: 22,
        title: 'Leverage Your Superpower to Invite Peers',
        action: `Lean into your #1 strength (${superpower.dimension.shortLabel}): invite 2–3 teammates to an informal 15-minute "Show What I Built" session this week.`,
        focusTag: 'Multiplier',
        minutes: pace,
      },
      {
        day: 23,
        title: 'Rehearse an Honest "Show, Don’t Tell" Demo',
        action:
          'Prepare a 5-minute live demo covering: the real pain point, what broke first, how you verified quality, and the exact minutes saved.',
        focusTag: 'Multiplier',
        minutes: pace,
      },
      {
        day: 24,
        title: 'Run Your Live Peer Demo & Share Templates',
        action:
          'Deliver the walkthrough and hand teammates your Day 21 reusable template. Invite questions with zero jargon and zero judgment.',
        focusTag: 'Multiplier',
        minutes: pace,
      },
      {
        day: 25,
        title: 'Pair-Build With One Curious Colleague',
        action:
          'Sit side-by-side for 20 minutes helping one teammate automate one of THEIR annoying weekly chores—let them drive the keyboard.',
        focusTag: 'Multiplier',
        minutes: pace,
      },
      {
        day: 26,
        title: 'Capture Peer Feedback & Upgrade Your Template',
        action:
          'Note the #1 point where a teammate got confused or stuck, and refine your shared playbook so the next person succeeds twice as fast.',
        focusTag: 'Flywheel Review',
        minutes: pace,
      },
      {
        day: 27,
        title: `Deep-Dive Your #2 Growth Lever (${gap2.shortLabel})`,
        action: `Pick one chapter or interactive lab from your top recommended open-source book targeting ${gap2.name} and apply one idea immediately.`,
        focusTag: gap2.shortLabel,
        minutes: pace,
      },
      {
        day: 28,
        title: 'Draft Your 30-Day Proof-of-Value Summary',
        action:
          'Summarize your 1 prototype shipped, 1 workflow automated (hours saved), and colleagues enabled in a crisp 5-bullet personal impact record.',
        focusTag: 'Workflow ROI',
        minutes: pace,
      },
      {
        day: 29,
        title: 'Scope Your Next Cross-Team Opportunity',
        action:
          'Identify one higher-leverage cross-team handoff or department workflow you could tackle in Days 31–60 with a small peer pod.',
        focusTag: 'Transformation',
        minutes: pace,
      },
      {
        day: 30,
        title: 'Retake the Compass & Launch Cycle 2',
        action:
          'Celebrate 30 days of showing up as a builder! Retake this assessment to measure your score lift across all 6 dimensions and keep the flywheel spinning.',
        focusTag: 'Compounding Loop',
        minutes: pace,
      },
    ],
  };

  return [week1, week2, week3, week4];
}

export function computeAssessmentReport(
  answers: Record<string, number>,
  roleId: RoleId,
  pace: DailyPace,
  userName: string
): AssessmentReport {
  const role = ROLE_TRACKS.find((r) => r.id === roleId) ?? ROLE_TRACKS[0];

  const dimensionResults: DimensionResult[] = DIMENSIONS.map((dim) => {
    const dimQuestions = QUESTIONS.filter((q) => q.dimension === dim.id);
    const total = dimQuestions.reduce((acc, q) => acc + (answers[q.id] ?? 1), 0);
    const rawAverage = dimQuestions.length ? total / dimQuestions.length : 1;
    // Map 1.0..5.0 smoothly to 0..100
    const score = Math.round(((rawAverage - 1) / 4) * 100);
    const band = getBand(score);
    const insight =
      score < 45 ? dim.lowInsight : score < 75 ? dim.midInsight : dim.highInsight;

    return {
      dimension: dim,
      score,
      rawAverage: Number(rawAverage.toFixed(2)),
      band,
      insight,
    };
  });

  const overallScore = Math.round(
    dimensionResults.reduce((acc, d) => acc + d.score, 0) / dimensionResults.length
  );

  const archetype =
    ARCHETYPES.find((a) => overallScore >= a.minScore && overallScore <= a.maxScore) ??
    ARCHETYPES[0];

  const sortedDesc = [...dimensionResults].sort((a, b) => b.score - a.score);
  const sortedAsc = [...dimensionResults].sort((a, b) => a.score - b.score);

  const superpower = sortedDesc[0];
  const topGaps: [DimensionResult, DimensionResult] = [sortedAsc[0], sortedAsc[1]];

  const microAction = MICRO_HABITS_BY_GAP[topGaps[0].dimension.id];
  const celebration = 'log one line in my Builder Log and feel the win';
  const tinyHabit: TinyHabitRecipe = {
    anchor: role.defaultAnchor,
    microAction,
    celebration,
    fullSentence: `After I ${role.defaultAnchor}, I will ${microAction}, then ${celebration}.`,
  };

  const recommendedProject = pickRecommendedProject(roleId, topGaps);
  const roadmap = build30DayRoadmap(roleId, pace, superpower, topGaps, recommendedProject);
  const recommendedBooks = pickRecommendedBooks(roleId, topGaps);

  return {
    overallScore,
    archetype,
    roleId,
    roleLabel: role.label,
    pace,
    userName: userName.trim(),
    dimensionResults,
    superpower,
    topGaps,
    tinyHabit,
    recommendedProject,
    roadmap,
    recommendedBooks,
    generatedAt: new Date().toISOString().slice(0, 10),
  };
}

export function generateMarkdownRoadmap(
  report: AssessmentReport,
  completedDays: number[]
): string {
  const headingName = report.userName ? `${report.userName}'s ` : '';
  const lines: string[] = [
    `# ${headingName}AI Champion Assessment & 30-Day Motivational Roadmap`,
    '',
    `- **AI Champion Score:** ${report.overallScore} / 100`,
    `- **Archetype:** ${report.archetype.title} (${report.archetype.subtitle})`,
    `- **Role Track:** ${report.roleLabel}`,
    `- **Daily Commitment:** ${report.pace} minutes/day`,
    `- **Generated:** ${report.generatedAt}`,
    '',
    `> "${report.archetype.quote}" — ${report.archetype.quoteAuthor}`,
    '',
    '## 6-Dimension Score Breakdown',
    '',
    '| Dimension | Score | Level | Focus Insight |',
    '| --- | --- | --- | --- |',
    ...report.dimensionResults.map(
      (d) => `| ${d.dimension.name} | ${d.score}/100 | ${d.band} | ${d.insight} |`
    ),
    '',
    `- **Top Superpower:** ${report.superpower.dimension.name} (${report.superpower.score}/100)`,
    `- **#1 Growth Lever:** ${report.topGaps[0].dimension.name} (${report.topGaps[0].score}/100)`,
    `- **#2 Growth Lever:** ${report.topGaps[1].dimension.name} (${report.topGaps[1].score}/100)`,
    '',
    '## Your Tiny Habit Recipe (BJ Fogg B=MAP Method)',
    '',
    `**${report.tinyHabit.fullSentence}**`,
    '',
    `## Matched Weekend Mini-Project: ${report.recommendedProject.title}`,
    '',
    `- **Goal:** ${report.recommendedProject.goal}`,
    `- **Skill Unlocked:** ${report.recommendedProject.skillUnlocked}`,
    `- **Suggested Tool:** ${report.recommendedProject.suggestedTool}`,
    `- **Done Looks Like:** ${report.recommendedProject.doneCriteria}`,
    '- **Safety Guardrail:** Use enterprise-approved AI tools for company data; keep personal accounts strictly for non-sensitive learning and synthetic data.',
    '',
    '## Personalized 30-Day Action Roadmap',
    '',
  ];

  for (const week of report.roadmap) {
    lines.push(`### Week ${week.week} (${week.daysLabel}): ${week.theme}`);
    lines.push(`*Expected Outcome:* ${week.outcome}`);
    lines.push('');
    for (const m of week.missions) {
      const done = completedDays.includes(m.day) ? 'x' : ' ';
      lines.push(`- [${done}] **Day ${m.day} — ${m.title}** *(${m.focusTag}, ~${m.minutes} min):* ${m.action}`);
    }
    lines.push('');
  }

  lines.push('## Recommended Interactive Open-Source Books (by Satya Gunampalli)');
  lines.push('');
  for (const b of report.recommendedBooks) {
    lines.push(`- [${b.title}](${b.url}) — ${b.whyRead}`);
  }
  lines.push('');
  lines.push('---');
  lines.push(
    'Inspired by Satya Gunampalli’s essay *"How to Become an AI Champion: Stop Watching, Start Building"* (https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html).'
  );

  return lines.join('\n');
}

export function generateShareText(report: AssessmentReport): string {
  return [
    `I just took the AI Champion Compass Assessment — scored ${report.overallScore}/100 (${report.archetype.title}) on the ${report.roleLabel} track.`,
    '',
    `Top strength: ${report.superpower.dimension.name} (${report.superpower.score}/100)`,
    `Next 30-day focus: ${report.topGaps[0].dimension.name} & ${report.topGaps[1].dimension.name}`,
    `Weekend build target: ${report.recommendedProject.title}`,
    '',
    `"Stop being a spectator. Become a builder." — Inspired by Satya Gunampalli's How to Become an AI Champion (https://satyagunampalli.com/blog-how-to-become-an-ai-champion.html)`,
  ].join('\n');
}
