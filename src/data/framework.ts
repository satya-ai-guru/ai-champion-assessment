import coverCompoundingHuman from '../assets/books/compounding-human.jpg';
import coverArchitectureOfIntelligence from '../assets/books/architecture-of-intelligence.jpg';
import coverAiNativeEnterprise from '../assets/books/ai-native-enterprise.jpg';
import coverEnterpriseAgenticAi from '../assets/books/enterprise-agentic-ai.jpg';
import coverEngineeringIntelligence from '../assets/books/engineering-intelligence.jpg';
import coverAiNativeStartup from '../assets/books/ai-native-startup.jpg';

export type RoleId = 'executive' | 'engineer' | 'product' | 'business';

export type DimensionId =
  | 'habit'
  | 'agentic'
  | 'builder'
  | 'workflow'
  | 'judgment'
  | 'multiplier';

export type DailyPace = 15 | 30 | 60;

export interface RoleTrack {
  id: RoleId;
  label: string;
  subtitle: string;
  audienceHint: string;
  defaultAnchor: string;
}

export interface DimensionDef {
  id: DimensionId;
  shortLabel: string;
  name: string;
  tagline: string;
  description: string;
  lowInsight: string;
  midInsight: string;
  highInsight: string;
}

export interface AssessmentOption {
  score: 1 | 2 | 3 | 4 | 5;
  title: string;
  detail: string;
}

export interface ScenarioVariant {
  context: string;
  prompt: string;
  options: AssessmentOption[];
}

export interface AssessmentQuestion {
  id: string;
  dimension: DimensionId;
  kind: 'behavioral' | 'scenario';
  prompt: string;
  options?: AssessmentOption[];
  roleScenarios?: Record<RoleId, ScenarioVariant>;
}

export interface ArchetypeDef {
  id: string;
  stage: number;
  minScore: number;
  maxScore: number;
  title: string;
  subtitle: string;
  headline: string;
  narrative: string;
  quote: string;
  quoteAuthor: string;
}

export interface WeekendProject {
  id: string;
  title: string;
  skillUnlocked: string;
  roles: RoleId[];
  targetDimensions: DimensionId[];
  goal: string;
  suggestedTool: string;
  doneCriteria: string;
}

export interface InteractiveBook {
  id: string;
  title: string;
  cover: string;
  url: string;
  dimensions: DimensionId[];
  roles: RoleId[];
  whyRead: string;
}

export const ROLE_TRACKS: RoleTrack[] = [
  {
    id: 'executive',
    label: 'Executive & People Leader',
    subtitle: 'CEO, CTO, CIO, VP, Director, Transformation Sponsor',
    audienceHint: 'Tailors scenarios to strategy, org rewiring, governance, and scaling AI champions.',
    defaultAnchor: 'review my morning priorities before the first leadership meeting',
  },
  {
    id: 'engineer',
    label: 'Engineer & Technical Builder',
    subtitle: 'Software Engineer, Architect, SRE, Platform, Data/ML',
    audienceHint: 'Tailors scenarios to coding agents, CI evaluation gates, observability, and automation.',
    defaultAnchor: 'open my IDE and review today’s pull requests or tickets',
  },
  {
    id: 'product',
    label: 'Product, TPM & Operations',
    subtitle: 'Product Manager, Technical Program Manager, Delivery, Ops',
    audienceHint: 'Tailors scenarios to specs, rapid prototyping, cross-team friction, and synthesis.',
    defaultAnchor: 'scan today’s roadmap updates and cross-team blockers',
  },
  {
    id: 'business',
    label: 'Business, Strategy & Functional Pro',
    subtitle: 'Finance, Marketing, HR, Sales, Consulting, Non-Technical',
    audienceHint: 'Tailors scenarios to no-code building, safe workflow automation, and team enablement.',
    defaultAnchor: 'pour my morning coffee and open my daily task list',
  },
];

export const DIMENSIONS: DimensionDef[] = [
  {
    id: 'habit',
    shortLabel: 'Daily Habit',
    name: 'Everyday AI Fluency & Habit',
    tagline: 'Integrating AI naturally into daily thinking, research, and decisions.',
    description:
      'Measures whether AI has shifted from an occasional novelty to an instinctive everyday thought partner for planning, synthesis, and problem framing.',
    lowInsight:
      'AI is still an occasional fallback. Anchoring a tiny 5-minute daily AI habit to an existing morning routine will unlock rapid confidence.',
    midInsight:
      'You use AI regularly for drafting and summarizing. Push into structured thinking, decision prep, and framing complex trade-offs.',
    highInsight:
      'AI is deeply woven into your daily operating rhythm. You instinctively spot high-leverage opportunities others overlook.',
  },
  {
    id: 'agentic',
    shortLabel: 'Agentic Craft',
    name: 'Agentic Execution & Tool Mastery',
    tagline: 'Moving beyond basic chat into multi-step agentic tools and rich context.',
    description:
      'Measures your fluency partnering with agentic harnesses (Antigravity, Claude Code, Codex, custom workflows) to execute multi-step work instead of single prompts.',
    lowInsight:
      'Most of your interaction is still single-turn chat. Picking one agentic workspace this week will multiply what you can deliver.',
    midInsight:
      'You iterate well in chat and try advanced features occasionally. Start delegating bounded multi-step tasks with explicit context.',
    highInsight:
      'You orchestrate agentic tools to produce complete artifacts, run verifications, and iterate like a high-leverage builder.',
  },
  {
    id: 'builder',
    shortLabel: 'Builder Mindset',
    name: 'Builder Mindset & Prototyping',
    tagline: 'Stopping spectatorship and shipping tangible prototypes without waiting for permission.',
    description:
      'Captures high agency—willingness to experiment responsibly with personal or side projects so learning happens by building real things.',
    lowInsight:
      'You mostly read or watch AI demos. Shipping one tiny working prototype in the next 14 days will transform your confidence.',
    midInsight:
      'You experiment occasionally when time allows. Protecting a recurring 30-minute builder block will turn curiosity into shipped proof.',
    highInsight:
      'You learn by shipping. Your portfolio of tangible prototypes proves what is possible far more persuasively than slide decks.',
  },
  {
    id: 'workflow',
    shortLabel: 'Workflow ROI',
    name: 'Workflow Redesign & Measurable ROI',
    tagline: 'Automating real personal and team friction with measurable time and quality gains.',
    description:
      'Evaluates whether you audit recurring bottlenecks, redesign end-to-end workflows, and measure concrete time recovered instead of vanity AI usage.',
    lowInsight:
      'Repetitive weekly tasks still consume manual effort. Automating just one 30-minute daily chore will create an immediate proof point.',
    midInsight:
      'You speed up isolated tasks. Next, map one full end-to-end workflow (inputs, checks, outputs) and baseline real hours recovered.',
    highInsight:
      'You systematically eliminate manual toil and tie AI improvements to clear speed, quality, and business outcome gains.',
  },
  {
    id: 'judgment',
    shortLabel: 'Trust & Evals',
    name: 'Evaluation, Judgment & Responsible AI',
    tagline: 'Verifying quality rigorously and upholding enterprise privacy and security.',
    description:
      'Measures critical verification of AI outputs, edge-case testing, human accountability, and strict protection of confidential or regulated data.',
    lowInsight:
      'Tighten verification habits and establish a bright line between personal learning accounts and enterprise-approved tools for work data.',
    midInsight:
      'You review outputs informally and respect basic policies. Build simple checklists and test cases so your automations stay trustworthy.',
    highInsight:
      'You pair high speed with disciplined verification and zero-trust data hygiene—earning the trust of risk, security, and leadership.',
  },
  {
    id: 'multiplier',
    shortLabel: 'Multiplier',
    name: 'Multiplier Leadership & Culture',
    tagline: 'Showing rather than telling—sharing templates, demos, and coaching peers.',
    description:
      'Measures the defining hallmark of an AI champion: how effectively you demystify AI for colleagues and multiply capability across your team.',
    lowInsight:
      'Your AI gains currently stay private. Sharing one honest 10-minute demo of what worked (and what failed) turns you into a catalyst.',
    midInsight:
      'You share tips informally when asked. Packaging reusable templates and running a small peer showcase will accelerate team momentum.',
    highInsight:
      'You are a genuine force multiplier—turning skeptics into builders through transparent demos, reusable patterns, and generous coaching.',
  },
];

export const QUESTIONS: AssessmentQuestion[] = [
  // ======================== 1. HABIT ========================
  {
    id: 'habit-1',
    dimension: 'habit',
    kind: 'behavioral',
    prompt: 'How consistently is AI integrated into your everyday professional thinking and planning?',
    options: [
      {
        score: 1,
        title: 'Rarely or almost never',
        detail: 'I mostly read headlines about AI or open a chatbot once in a while out of curiosity.',
      },
      {
        score: 2,
        title: 'A few times a week for quick lookups',
        detail: 'I occasionally summarize an article, polish an email, or ask a one-off question.',
      },
      {
        score: 3,
        title: 'Daily for drafting and basic tasks',
        detail: 'AI helps me write, summarize notes, and speed up routine personal tasks most days.',
      },
      {
        score: 4,
        title: 'Daily as a structured thinking partner',
        detail: 'I use AI every day to plan work, stress-test decisions, research unfamiliar domains, and explore options.',
      },
      {
        score: 5,
        title: 'Instinctive first reflex across complex work',
        detail: 'Whenever I face a hard problem or repetitive chore, I immediately ask how AI can elevate quality, automate steps, or create a reusable asset.',
      },
    ],
  },
  {
    id: 'habit-2',
    dimension: 'habit',
    kind: 'behavioral',
    prompt: 'How deliberately do you invest in your own personal AI fluency outside formal company training?',
    options: [
      {
        score: 1,
        title: 'Waiting for my organization',
        detail: 'I have not set up a personal AI account yet and am waiting for company workshops or mandates.',
      },
      {
        score: 2,
        title: 'Passive consumer',
        detail: 'I follow AI posts or videos, but rarely practice hands-on outside of occasional free trials.',
      },
      {
        score: 3,
        title: 'Occasional explorer',
        detail: 'I have a personal account (ChatGPT, Claude, or Gemini) and test new capabilities every couple of weeks.',
      },
      {
        score: 4,
        title: 'Regular weekly practitioner',
        detail: 'I dedicate focused personal time each week to practice new workflows on non-sensitive topics.',
      },
      {
        score: 5,
        title: 'Disciplined compounding learner',
        detail: 'I keep a personal log of experiments, prompts, and lessons learned—steadily expanding my capability every week.',
      },
    ],
  },
  {
    id: 'habit-3',
    dimension: 'habit',
    kind: 'scenario',
    prompt: 'Role Scenario — Everyday AI Thinking',
    roleScenarios: {
      executive: {
        context:
          'You have 48 hours to prepare for a high-stakes leadership offsite on a market shift outside your core domain.',
        prompt: 'How do you weave AI into your preparation?',
        options: [
          { score: 1, title: 'Skip AI entirely', detail: 'Rely solely on existing briefing decks and ask staff to compile background notes.' },
          { score: 2, title: 'Quick background summary', detail: 'Ask a chatbot for a generic 1-page summary of industry trends.' },
          { score: 3, title: 'Structured Q&A prep', detail: 'Use AI to synthesize public analyst reports and generate initial talking points.' },
          { score: 4, title: 'Red-team your strategy', detail: 'Have AI act as a skeptical board member to challenge assumptions, expose blind spots, and sharpen debate questions.' },
          { score: 5, title: 'Interactive pre-read + scenario workshop', detail: 'Use AI to build a crisp executive pre-read, stress-test 3 strategic options, and prepare live decision trade-offs for the room.' },
        ],
      },
      engineer: {
        context:
          'You need to ramp up on an unfamiliar distributed subsystem and propose an architecture change by Friday.',
        prompt: 'What is your natural first move?',
        options: [
          { score: 1, title: 'Manual code reading only', detail: 'Read docs and code line by line without using AI assistants.' },
          { score: 2, title: 'Look up syntax or APIs', detail: 'Ask AI occasional syntax questions when you get stuck.' },
          { score: 3, title: 'Explain key modules', detail: 'Paste public patterns or approved snippets to understand unfamiliar design patterns faster.' },
          { score: 4, title: 'Co-design & trade-off matrix', detail: 'Use approved AI tools to map dependencies, compare failure modes, and draft an ADR with edge cases.' },
          { score: 5, title: 'Rapid spike + living context pack', detail: 'Use an agentic tool to trace call paths, generate a verified prototype spike, and publish a reusable onboarding guide for peers.' },
        ],
      },
      product: {
        context:
          'Customer feedback from 40 interviews and support tickets just arrived ahead of quarterly roadmap planning.',
        prompt: 'How do you turn that raw input into a roadmap decision?',
        options: [
          { score: 1, title: 'Manual spreadsheet tagging', detail: 'Read and categorize every note manually over several days.' },
          { score: 2, title: 'High-level summary', detail: 'Ask AI to summarize a few transcripts for quick bullet points.' },
          { score: 3, title: 'Theme clustering', detail: 'Use an approved AI tool to cluster recurring pain points and draft initial problem statements.' },
          { score: 4, title: 'Evidence-backed prioritization', detail: 'Cross-check AI-extracted themes against retention metrics, trace exact quotes, and draft 3 competing hypotheses.' },
          { score: 5, title: 'Repeatable insight-to-prototype loop', detail: 'Build a reusable synthesis prompt/workflow, generate clickable concept prototypes for top 3 themes, and validate with customers within days.' },
        ],
      },
      business: {
        context:
          'Your leadership asks you to propose a new customer onboarding improvement plan in a domain you haven’t led before.',
        prompt: 'How do you use AI to accelerate your thinking?',
        options: [
          { score: 1, title: 'Traditional web search only', detail: 'Search articles manually and draft a slide deck from a blank page.' },
          { score: 2, title: 'Polish final writing', detail: 'Write the whole proposal yourself, then ask AI to fix grammar at the end.' },
          { score: 3, title: 'Brainstorm an outline', detail: 'Use AI to brainstorm initial ideas and create a rough document outline.' },
          { score: 4, title: 'Interactive thought partner', detail: 'Use AI to research best practices, pressure-test risks, and tailor messaging for different stakeholders.' },
          { score: 5, title: 'End-to-end interactive proposal', detail: 'Pair AI research with a simple interactive cost/impact calculator or prototype walkthrough that makes the recommendation unmistakable.' },
        ],
      },
    },
  },

  // ======================== 2. AGENTIC ========================
  {
    id: 'agentic-1',
    dimension: 'agentic',
    kind: 'behavioral',
    prompt: 'Where does most of your hands-on AI work sit on the spectrum from chat prompts to agentic tools?',
    options: [
      {
        score: 1,
        title: 'Single-turn Q&A only',
        detail: 'I type short one-line questions into a chat window and take the first answer.',
      },
      {
        score: 2,
        title: 'Conversational back-and-forth',
        detail: 'I refine answers over several chat turns and occasionally attach a file.',
      },
      {
        score: 3,
        title: 'Structured context & custom instructions',
        detail: 'I supply clear goals, constraints, examples, and reusable system instructions or Gems/Projects.',
      },
      {
        score: 4,
        title: 'Hands-on with agentic workspaces',
        detail: 'I actively use at least one agentic tool (Antigravity, Claude Code, Codex, or multi-step workflows) to generate files, apps, or analyses.',
      },
      {
        score: 5,
        title: 'Orchestrating multi-step agentic delivery',
        detail: 'I break complex objectives into clear specs, delegate multi-step execution to agents, verify outputs systematically, and iterate to production quality.',
      },
    ],
  },
  {
    id: 'agentic-2',
    dimension: 'agentic',
    kind: 'behavioral',
    prompt: 'How effectively do you curate and supply context (examples, constraints, domain rules) when working with AI?',
    options: [
      {
        score: 1,
        title: 'Minimal context',
        detail: 'I usually ask broad questions and feel frustrated when the output sounds generic.',
      },
      {
        score: 2,
        title: 'Ad-hoc pasted snippets',
        detail: 'I occasionally paste background text when the first response misses the mark.',
      },
      {
        score: 3,
        title: 'Clear brief per task',
        detail: 'I routinely specify audience, tone, format, and success criteria up front.',
      },
      {
        score: 4,
        title: 'Reusable context packs',
        detail: 'I maintain clean reference docs, style guides, or structured templates I feed into AI workflows repeatedly.',
      },
      {
        score: 5,
        title: 'Systematic context engineering',
        detail: 'I design structured context stacks, rules, and examples so agents consistently deliver high-precision outcomes with minimal rework.',
      },
    ],
  },
  {
    id: 'agentic-3',
    dimension: 'agentic',
    kind: 'scenario',
    prompt: 'Role Scenario — Moving Beyond Basic Chat',
    roleScenarios: {
      executive: {
        context:
          'You want to explore how an AI-native competitor might disrupt one of your core product lines before your next board meeting.',
        prompt: 'How do you tackle this using modern AI tools?',
        options: [
          { score: 1, title: 'Ask a 1-line chat question', detail: 'Type "How could AI disrupt our industry?" and skim the bullet list.' },
          { score: 2, title: 'Delegate to an analyst only', detail: 'Ask a team member to compile a traditional PowerPoint over three weeks.' },
          { score: 3, title: 'Multi-turn chat deep dive', detail: 'Spend 30 minutes probing assumptions in chat and copy notes into slides.' },
          { score: 4, title: 'Structured research & model comparison', detail: 'Feed public filings and structured prompts into a deep-research workflow to compare 3 disruption scenarios.' },
          { score: 5, title: 'Build a live interactive simulation', detail: 'Partner with an agentic workspace to produce an interactive scenario model and clickable mock competitor flow you can walk the leadership team through live.' },
        ],
      },
      engineer: {
        context:
          'A legacy service needs a new API endpoint, unit/integration tests, OpenTelemetry instrumentation, and updated documentation.',
        prompt: 'How do you partner with agentic tools to deliver it?',
        options: [
          { score: 1, title: 'Hand-code everything manually', detail: 'Avoid AI coding tools due to distrust or habit.' },
          { score: 2, title: 'Autocomplete snippets only', detail: 'Use inline autocomplete for boilerplate lines while writing the rest manually.' },
          { score: 3, title: 'Copy-paste from browser chat', detail: 'Ask a web chatbot to write functions and manually copy code into your editor.' },
          { score: 4, title: 'Agentic coding workflow', detail: 'Use Claude Code, Codex, or Antigravity with a crisp spec to implement, run tests, and fix failures iteratively.' },
          { score: 5, title: 'Spec-driven agentic delivery + evals', detail: 'Provide architectural context and invariants, let the agent implement across code/tests/telemetry/docs, then rigorously review diffs, edge cases, and security.' },
        ],
      },
      product: {
        context:
          'Your engineering partners are unclear on how a proposed self-service onboarding flow should feel before committing sprint capacity.',
        prompt: 'What artifact do you bring to the alignment review?',
        options: [
          { score: 1, title: 'Long text document', detail: 'Write a 6-page static PRD describing screens in prose.' },
          { score: 2, title: 'AI-polished text PRD', detail: 'Use chat AI to tighten the prose in your PRD.' },
          { score: 3, title: 'Static wireframe sketches', detail: 'Draw static boxes in slides and explain transitions verbally.' },
          { score: 4, title: 'AI-generated clickable prototype', detail: 'Use an agentic builder tool to ship a working interactive browser prototype in 45 minutes for real click-through feedback.' },
          { score: 5, title: 'Interactive prototype + test rubric', detail: 'Build 2–3 competing interactive variants with an agent, test them with 5 users, and bring evidence + clear acceptance criteria to engineering.' },
        ],
      },
      business: {
        context:
          'You want to turn a messy monthly operational spreadsheet into a clear executive summary and interactive trend view.',
        prompt: 'How do you use AI to get it done (using sanitized/approved data)?',
        options: [
          { score: 1, title: 'Manual pivot tables & copy-paste', detail: 'Spend half a day manually rebuilding charts and typing narrative bullets.' },
          { score: 2, title: 'Ask chat for formula help', detail: 'Ask a chatbot for an Excel formula when you get stuck.' },
          { score: 3, title: 'Draft summary bullets in chat', detail: 'Paste summary totals into an approved AI tool to draft narrative commentary.' },
          { score: 4, title: 'Multi-step analysis workflow', detail: 'Use an approved agentic analysis tool to inspect anomalies, generate clean charts, and verify calculations.' },
          { score: 5, title: 'Reusable interactive dashboard app', detail: 'Build a clean reusable web dashboard or automated report template that refreshes insights in minutes every month.' },
        ],
      },
    },
  },

  // ======================== 3. BUILDER ========================
  {
    id: 'builder-1',
    dimension: 'builder',
    kind: 'behavioral',
    prompt: 'Over the past 90 days, what tangible things have you actually built using AI (personal or work)?',
    options: [
      {
        score: 1,
        title: 'Nothing built yet',
        detail: 'I have read about AI tools and watched demos, but haven’t built an artifact of my own yet.',
      },
      {
        score: 2,
        title: 'Saved a few useful prompts',
        detail: 'I keep a couple of prompts I reuse for writing or summarizing.',
      },
      {
        score: 3,
        title: 'Built 1 simple workflow or custom assistant',
        detail: 'I created a custom GPT/Gem, checklist generator, or simple personal helper.',
      },
      {
        score: 4,
        title: 'Shipped 2–3 working prototypes or automations',
        detail: 'I have built real dashboards, mini-apps, review helpers, or automated reports that save time.',
      },
      {
        score: 5,
        title: 'Active builder with a repeatable portfolio',
        detail: 'I routinely spin up interactive apps, simulators, agents, or reusable tools—and iterate on them from real user feedback.',
      },
    ],
  },
  {
    id: 'builder-2',
    dimension: 'builder',
    kind: 'behavioral',
    prompt: 'When you spot an exciting AI idea that isn’t on anyone’s official roadmap yet, how do you respond?',
    options: [
      {
        score: 1,
        title: 'Wait for leadership approval',
        detail: 'Assume it requires a formal budget, training program, or committee before starting.',
      },
      {
        score: 2,
        title: 'Bookmark it for later',
        detail: 'Save a link or mention it in conversation, though rarely find time to try it.',
      },
      {
        score: 3,
        title: 'Research feasibility first',
        detail: 'Read a few guides or compare vendors before attempting a hands-on trial.',
      },
      {
        score: 4,
        title: 'Run a quick time-boxed experiment',
        detail: 'Spend 30–60 minutes testing a small safe proof-of-concept using public or synthetic data.',
      },
      {
        score: 5,
        title: 'Ship a working proof-of-value fast',
        detail: 'Build a tangible working prototype quickly, learn what works and fails, and bring live evidence to spark momentum.',
      },
    ],
  },
  {
    id: 'builder-3',
    dimension: 'builder',
    kind: 'scenario',
    prompt: 'Role Scenario — Embracing the Builder Mindset',
    roleScenarios: {
      executive: {
        context:
          'You want your organization to stop talking abstractly about AI and start building real capability, yet several VPs say "our teams are too busy right now."',
        prompt: 'What action sends the strongest signal?',
        options: [
          { score: 1, title: 'Send an encouraging memo', detail: 'Email the org urging everyone to take an online AI course when they have spare time.' },
          { score: 2, title: 'Form an AI steering committee', detail: 'Schedule monthly review meetings to collect status slides on AI interest.' },
          { score: 3, title: 'Sponsor an external speaker', detail: 'Host a 1-hour inspirational talk on industry AI trends.' },
          { score: 4, title: 'Carve out protected builder time', detail: 'Sponsor a 2-week builder sprint with clear safe sandboxes and showcase demos.' },
          { score: 5, title: 'Lead by building yourself first', detail: 'Personally build a small working tool or simulator over a weekend, demo it live (warts and all), and challenge each leader to ship one practical workflow in 30 days.' },
        ],
      },
      engineer: {
        context:
          'You notice engineers lose 2 hours every week manually triaging flaky CI failures and repetitive PR review comments.',
        prompt: 'How do you approach turning this frustration into builder momentum?',
        options: [
          { score: 1, title: 'Accept it as normal toil', detail: 'Vent about it in standup and move back to feature tickets.' },
          { score: 2, title: 'Open a backlog ticket', detail: 'File a low-priority ticket hoping the platform team fixes it next quarter.' },
          { score: 3, title: 'Write a wiki guideline', detail: 'Document best practices in Confluence so engineers remember to check manually.' },
          { score: 4, title: 'Prototype a helper script/agent', detail: 'Build a safe prototype triage assistant on synthetic logs to prove feasibility.' },
          { score: 5, title: 'Ship an evaluated workflow + share metrics', detail: 'Build a scoped PR/CI triage agent with clear accuracy checks, measure hours recovered over two sprints, and open-source the template internally.' },
        ],
      },
      product: {
        context:
          'You have an idea for an interactive ROI estimator that would help stakeholders grasp a new feature’s value, but engineering has zero bandwidth this month.',
        prompt: 'What do you do?',
        options: [
          { score: 1, title: 'Shelve the idea', detail: 'Wait until next quarter when a frontend engineer becomes available.' },
          { score: 2, title: 'Describe it in a slide', detail: 'Add a bullet point explaining what the estimator would show.' },
          { score: 3, title: 'Build a static spreadsheet', detail: 'Put together a rough spreadsheet table and share screenshots.' },
          { score: 4, title: 'Build a live interactive prototype yourself', detail: 'Use an agentic tool to build a working web calculator in an hour with sample numbers.' },
          { score: 5, title: 'Ship, test with users & refine', detail: 'Build the working prototype, gather live feedback from 3 stakeholders, refine edge cases, and hand engineering a validated interactive spec.' },
        ],
      },
      business: {
        context:
          'New hires on your team repeatedly ask the same 25 onboarding questions, slowing down senior teammates every month.',
        prompt: 'How do you respond?',
        options: [
          { score: 1, title: 'Answer ad hoc in chat', detail: 'Keep replying one by one whenever someone gets stuck.' },
          { score: 2, title: 'Forward old emails', detail: 'Collect a folder of PDFs and hope new hires read them.' },
          { score: 3, title: 'Draft a cleaner FAQ doc with AI', detail: 'Use AI to rewrite and organize the FAQ into a readable guide.' },
          { score: 4, title: 'Build an interactive onboarding assistant', detail: 'Assemble approved onboarding guides into an enterprise-safe Q&A helper and test common questions.' },
          { score: 5, title: 'Build, validate & track ramp time', detail: 'Launch a governed onboarding assistant + day-1 checklist, test accuracy against real questions, and measure how much faster new hires ramp up.' },
        ],
      },
    },
  },

  // ======================== 4. WORKFLOW ========================
  {
    id: 'workflow-1',
    dimension: 'workflow',
    kind: 'behavioral',
    prompt: 'How have you applied AI to your own recurring weekly workflows?',
    options: [
      {
        score: 1,
        title: 'No recurring workflows automated yet',
        detail: 'My weekly reporting, research, and prep routines look essentially the same as two years ago.',
      },
      {
        score: 2,
        title: 'Ad-hoc shortcuts only',
        detail: 'I occasionally speed up a task with AI, but nothing is repeatable week to week.',
      },
      {
        score: 3,
        title: 'One repeatable workflow improved',
        detail: 'I streamlined one regular task (like meeting synthesis or status prep) using a consistent approach.',
      },
      {
        score: 4,
        title: 'Multiple workflows redesigned with time tracked',
        detail: 'I have mapped inputs, quality checks, and outputs for 2–3 recurring workflows saving 30+ minutes daily.',
      },
      {
        score: 5,
        title: 'End-to-end workflow redesign with measurable ROI',
        detail: 'I systematically audit friction across personal and team workflows, measure baseline vs. post-AI cycle time and quality, and retire manual handoffs.',
      },
    ],
  },
  {
    id: 'workflow-2',
    dimension: 'workflow',
    kind: 'behavioral',
    prompt: 'How do you measure whether an AI effort is actually delivering real value?',
    options: [
      {
        score: 1,
        title: 'Gut feeling or novelty',
        detail: 'If an AI demo looks cool or feels fast in the moment, I count it as a win.',
      },
      {
        score: 2,
        title: 'Usage activity counts',
        detail: 'I mainly look at how many prompts, licenses, or AI features were used.',
      },
      {
        score: 3,
        title: 'Informal time estimates',
        detail: 'I notice roughly how many minutes a workflow feels like it saved.',
      },
      {
        score: 4,
        title: 'Before-and-after baseline comparison',
        detail: 'I compare elapsed time, rework, and output quality against how the task worked before AI.',
      },
      {
        score: 5,
        title: 'Balanced outcome & durability scorecard',
        detail: 'I track verified time recovered, defect/rework rates, adoption durability after 30 days, and cost per verified outcome.',
      },
    ],
  },
  {
    id: 'workflow-3',
    dimension: 'workflow',
    kind: 'scenario',
    prompt: 'Role Scenario — Escaping Adoption Theater',
    roleScenarios: {
      executive: {
        context:
          'Six months after rolling out enterprise AI licenses, IT reports "78% weekly active users," yet delivery lead times and operating costs haven’t budged.',
        prompt: 'What is your diagnosis and next move?',
        options: [
          { score: 1, title: 'Celebrate the 78% metric', detail: 'Present license adoption to the board as proof of AI transformation.' },
          { score: 2, title: 'Buy a second AI tool', detail: 'Assume another vendor’s model will magically produce better P&L results.' },
          { score: 3, title: 'Mandate higher prompt targets', detail: 'Ask managers to track individual AI usage quotas in performance reviews.' },
          { score: 4, title: 'Focus on workflow bottlenecks', detail: 'Pick 3 high-friction end-to-end workflows and assign single-threaded owners to redesign them.' },
          { score: 5, title: 'Rewire 3 workflows with audited baselines', detail: 'Replace license vanity metrics with intent-to-outcome time, defect escape, and cost per outcome across 3 redesigned end-to-end workflows in a 90-day sprint.' },
        ],
      },
      engineer: {
        context:
          'Your team ships 40% more PRs after adopting AI coding assistants, yet production rollbacks and review bottlenecks are creeping upward.',
        prompt: 'How do you fix the workflow?',
        options: [
          { score: 1, title: 'Ban AI coding tools', detail: 'Roll back AI usage completely to protect stability.' },
          { score: 2, title: 'Keep pushing PR volume', detail: 'Treat higher commit counts as success and ask reviewers to work faster.' },
          { score: 3, title: 'Add manual review checklists', detail: 'Ask senior engineers to inspect every AI-written line manually.' },
          { score: 4, title: 'Pair velocity with quality telemetry', detail: 'Track AI code survival, revert rate, and defect escape alongside automated test gates.' },
          { score: 5, title: 'Automate deterministic CI eval gates', detail: 'Redesign the SDLC workflow with spec-first prompts, automated schema/policy/regression CI gates, and balanced velocity + durability metrics.' },
        ],
      },
      product: {
        context:
          'Your weekly cross-functional status rollup eats 4 hours every Thursday across 6 teams, and stakeholders still miss critical blockers.',
        prompt: 'How do you redesign this workflow?',
        options: [
          { score: 1, title: 'Keep copying slides manually', detail: 'Maintain the current manual template because executives recognize it.' },
          { score: 2, title: 'Polish wording with chat', detail: 'Continue collecting everything manually, then use AI to tighten executive summaries.' },
          { score: 3, title: 'Standardize team prompts', detail: 'Give each team a prompt to format their update consistently.' },
          { score: 4, title: 'Automate ingestion & exception flagging', detail: 'Connect approved issue/doc exports to an AI synthesis workflow that flags real risks and schedule drift automatically.' },
          { score: 5, title: 'Eliminate status theater completely', detail: 'Replace manual status slides with an automated telemetry-backed digest highlighting only blockers, trade-offs, and decisions needed—saving 3+ hours/week across all 6 teams.' },
        ],
      },
      business: {
        context:
          'Every Monday morning you spend 90 minutes assembling recurring client or internal briefings from 4 different sources.',
        prompt: 'What is the highest-leverage AI Champion move?',
        options: [
          { score: 1, title: 'Do it manually as usual', detail: 'Assume automating it would take longer than just doing it.' },
          { score: 2, title: 'Use AI only for the closing paragraph', detail: 'Still assemble all inputs and structure manually.' },
          { score: 3, title: 'Save a single prompt template', detail: 'Paste sanitized highlights into a saved prompt each week to cut drafting time in half.' },
          { score: 4, title: 'Map inputs, rules & verification', detail: 'Create a structured reusable workflow in an approved tool with a 3-point accuracy check—cutting 90 minutes to 20.' },
          { score: 5, title: 'Automate, measure & share the template', detail: 'Turn it into a repeatable workflow saving 60+ minutes weekly, log verified quality, and share the template so 5 teammates save the same hour every Monday.' },
        ],
      },
    },
  },

  // ======================== 5. JUDGMENT & GOVERNANCE ========================
  {
    id: 'judgment-1',
    dimension: 'judgment',
    kind: 'behavioral',
    prompt: 'How rigorously do you verify and pressure-test AI outputs before relying on them or sharing them?',
    options: [
      {
        score: 1,
        title: 'Take outputs mostly at face value',
        detail: 'If an AI response sounds fluent and confident, I rarely double-check underlying facts or logic.',
      },
      {
        score: 2,
        title: 'Quick skim for obvious typos',
        detail: 'I glance through outputs to make sure nothing looks blatantly strange.',
      },
      {
        score: 3,
        title: 'Spot-check key claims and math',
        detail: 'I verify major numbers, citations, or logic before sending anything important.',
      },
      {
        score: 4,
        title: 'Deliberate verification & edge-case checks',
        detail: 'I check assumptions, test edge cases, cross-reference source data, and take full personal accountability for every deliverable.',
      },
      {
        score: 5,
        title: 'Structured evaluation criteria & guardrails',
        detail: 'I pair AI workflows with explicit rubrics, golden test cases, deterministic checks, and clear human-in-the-loop approval gates.',
      },
    ],
  },
  {
    id: 'judgment-2',
    dimension: 'judgment',
    kind: 'behavioral',
    prompt: 'How disciplined are you about data privacy, security, and enterprise-approved tools when experimenting with AI?',
    options: [
      {
        score: 1,
        title: 'Unsure of the boundaries',
        detail: 'I am not sure which AI tools are approved at work or what data is safe to share.',
      },
      {
        score: 2,
        title: 'Avoid work experimentation altogether',
        detail: 'I stay away from using AI on workplace problems because security policies feel confusing.',
      },
      {
        score: 3,
        title: 'Generally cautious',
        detail: 'I avoid pasting obvious secrets or customer names, though I haven’t formally verified approved tools.',
      },
      {
        score: 4,
        title: 'Strict separation of personal vs. enterprise',
        detail: 'I use personal accounts strictly for non-sensitive learning/side projects and only enterprise-approved tools for company data.',
      },
      {
        score: 5,
        title: 'Trusted governance champion',
        detail: 'I model zero-trust hygiene (least-privilege access, synthetic test data, approved sandboxes, auditability) and help colleagues experiment safely within policy.',
      },
    ],
  },
  {
    id: 'judgment-3',
    dimension: 'judgment',
    kind: 'scenario',
    prompt: 'Role Scenario — Responsible AI & Critical Judgment',
    roleScenarios: {
      executive: {
        context:
          'An enthusiastic team shares a slick AI prototype that automates customer escalations—and you realize they pasted real customer records into an unapproved personal AI account.',
        prompt: 'How do you handle this as an AI transformation leader?',
        options: [
          { score: 1, title: 'Ignore it to keep momentum', detail: 'Praise the speed and overlook the data policy breach.' },
          { score: 2, title: 'Publicly reprimand & freeze AI', detail: 'Shut down all grassroots AI experimentation across the department.' },
          { score: 3, title: 'Send a generic policy reminder', detail: 'Forward the IT Acceptable Use PDF without fixing the lack of safe tools.' },
          { score: 4, title: 'Remediate privately & provide a safe path', detail: 'Address the data incident immediately with security, while guiding the team onto enterprise-approved tools.' },
          { score: 5, title: 'Turn risk into a governed paved path', detail: 'Contain and remediate cleanly with InfoSec, recognize the team’s initiative without condoning the breach, and fast-track an approved sandbox with synthetic test data so safe experimentation thrives.' },
        ],
      },
      engineer: {
        context:
          'An agentic workflow you built to assist incident diagnostics proposes executing a write command against production infrastructure.',
        prompt: 'What architecture do you enforce before shipping?',
        options: [
          { score: 1, title: 'Give the agent admin credentials', detail: 'Let it auto-remediate directly so MTTR looks fast.' },
          { score: 2, title: 'Add a prompt instruction "be careful"', detail: 'Rely on system prompt wording to stop bad commands.' },
          { score: 3, title: 'Log actions after the fact', detail: 'Allow execution and review logs the next morning.' },
          { score: 4, title: 'Read-only scope + human approval', detail: 'Restrict agent tokens to least-privilege read-only and require explicit human approval for any state change.' },
          { score: 5, title: 'Zero-trust HITL + OpenTelemetry + evals', detail: 'Enforce least-privilege tool scoping, deterministic schema/policy validation, mandatory HITL approval gates for writes, full OpenTelemetry traces, and chaos-tested rollback paths.' },
        ],
      },
      product: {
        context:
          'An AI-generated competitive briefing cites three impressive statistics that strongly support your roadmap pitch—and your review meeting starts in 20 minutes.',
        prompt: 'What do you do?',
        options: [
          { score: 1, title: 'Put them straight in the deck', detail: 'Assume the AI pulled accurate recent figures.' },
          { score: 2, title: 'Add a tiny disclaimer', detail: 'Include the stats with a footnote saying "AI-assisted research."' },
          { score: 3, title: 'Keep the ones that sound plausible', detail: 'Drop the wildest stat and keep two that match your intuition.' },
          { score: 4, title: 'Verify primary sources or cut them', detail: 'Check every stat against primary reports right now; remove any claim you cannot verify.' },
          { score: 5, title: 'Verify & upgrade your workflow', detail: 'Only present primary-source verified numbers, and update your research prompt to require direct verifiable citations and flag uncertainty explicitly.' },
        ],
      },
      business: {
        context:
          'A colleague wants to upload a confidential quarterly pricing spreadsheet into a free personal chatbot to speed up an executive deck.',
        prompt: 'How do you respond?',
        options: [
          { score: 1, title: 'Encourage them to go for it', detail: 'Speed matters most right now.' },
          { score: 2, title: 'Stay out of it', detail: 'Say nothing since it isn’t your project.' },
          { score: 3, title: 'Just say "don’t use AI"', detail: 'Tell them to do the whole analysis manually instead.' },
          { score: 4, title: 'Show the safe alternative', detail: 'Flag the confidentiality risk immediately and point them to the enterprise-approved AI tool—or anonymized/synthetic placeholder numbers.' },
          { score: 5, title: 'Coach safe habits + share a quick checklist', detail: 'Help them switch to an enterprise-approved workspace (or sanitized structure), complete the deck safely in half the time, and share a 1-page "Safe AI Experimentation" guide with the team.' },
        ],
      },
    },
  },

  // ======================== 6. MULTIPLIER ========================
  {
    id: 'multiplier-1',
    dimension: 'multiplier',
    kind: 'behavioral',
    prompt: 'How actively do you share what you build and help colleagues become more capable with AI?',
    options: [
      {
        score: 1,
        title: 'Keep AI usage mostly to myself',
        detail: 'I rarely talk about or show how I use AI with colleagues.',
      },
      {
        score: 2,
        title: 'Mention tools casually',
        detail: 'I occasionally tell teammates about a new AI model or article I saw.',
      },
      {
        score: 3,
        title: 'Help when asked',
        detail: 'If a coworker asks for a prompt or tip, I gladly walk them through what I did.',
      },
      {
        score: 4,
        title: 'Proactive demonstrator & template sharer',
        detail: 'I share working demos, reusable prompts/templates, and honest lessons learned—including what failed—with my team.',
      },
      {
        score: 5,
        title: 'Recognized force multiplier',
        detail: 'I run practical show-and-tells, help peers redesign their own workflows, and measure my success by how many teammates are now building confidently.',
      },
    ],
  },
  {
    id: 'multiplier-2',
    dimension: 'multiplier',
    kind: 'behavioral',
    prompt: 'How consistently do you close your own continuous improvement loop (Explore → Learn → Build → Evaluate → Share → Improve)?',
    options: [
      {
        score: 1,
        title: 'Sporadic bursts only',
        detail: 'I get inspired occasionally, try AI for a day, and drift back to old habits.',
      },
      {
        score: 2,
        title: 'Explore & learn mostly',
        detail: 'I stay informed and learn new concepts, but rarely finish the Build → Share half of the loop.',
      },
      {
        score: 3,
        title: 'Build for myself',
        detail: 'I explore, learn, and build useful things personally, though I rarely evaluate formally or share widely.',
      },
      {
        score: 4,
        title: 'Regular build-and-share cadence',
        detail: 'Most months I ship an improvement, review what worked, and share takeaways with teammates.',
      },
      {
        score: 5,
        title: 'Compounding flywheel in motion',
        detail: 'Every experiment feeds better context, sharper workflows, peer feedback, and my next higher-leverage challenge.',
      },
    ],
  },
  {
    id: 'multiplier-3',
    dimension: 'multiplier',
    kind: 'scenario',
    prompt: 'Role Scenario — Showing, Not Telling',
    roleScenarios: {
      executive: {
        context:
          'Middle managers across your organization quietly feel skeptical or anxious about AI—viewing it either as hype or a threat to their team’s identity.',
        prompt: 'What leadership move turns quiet skeptics into active champions?',
        options: [
          { score: 1, title: 'Top-down compliance mandate', detail: 'Require weekly AI usage reports from every manager.' },
          { score: 2, title: 'Ignore the skepticism', detail: 'Focus exclusively on a small central AI lab and bypass skeptics.' },
          { score: 3, title: 'Circulate an inspirational slide deck', detail: 'Send a presentation explaining why AI is important for the company’s future.' },
          { score: 4, title: 'Co-design pain relief with them', detail: 'Sit with skeptical managers, pick their single most painful operational bottleneck, and solve it together with visible relief.' },
          { score: 5, title: 'Create psychological safety + peer showcases', detail: 'Address anxieties candidly, reward capability leverage over headcount size, spotlight real peer-built workflows (honestly sharing failures too), and celebrate early champions.' },
        ],
      },
      engineer: {
        context:
          'You just built an internal workflow that cuts a painful debugging or migration task from 3 hours down to 20 minutes.',
        prompt: 'What do you do next?',
        options: [
          { score: 1, title: 'Keep it in your local repo', detail: 'Use it quietly as your personal productivity edge.' },
          { score: 2, title: 'Drop a quick Slack note', detail: 'Mention "I automated X with AI" without sharing code or context.' },
          { score: 3, title: 'Push code with minimal README', detail: 'Commit the script to a repo for anyone who happens to discover it.' },
          { score: 4, title: 'Run a 15-minute live team demo', detail: 'Walk teammates through the problem, prompts/context, failure modes, and how to run it.' },
          { score: 5, title: 'Package as a paved path & coach 2 peers', detail: 'Turn it into a documented reusable template with safety checks, demo it live, and pair with 2 teammates to adapt it to their services.' },
        ],
      },
      product: {
        context:
          'Half your peer group feels overwhelmed by the flood of new AI tools and says they don’t know where to start.',
        prompt: 'How do you multiply their confidence?',
        options: [
          { score: 1, title: 'Send a list of 30 AI tools', detail: 'Forward a giant newsletter directory of trending AI apps.' },
          { score: 2, title: 'Tell them to figure it out', detail: 'Say everyone just needs to make time to watch YouTube tutorials.' },
          { score: 3, title: 'Share one static prompt', detail: 'Email a copy-paste prompt with no walkthrough.' },
          { score: 4, title: 'Host a practical 20-minute build-along', detail: 'Pick ONE tool and ONE shared pain point and solve it live together.' },
          { score: 5, title: 'Launch a lightweight 30-day peer circle', detail: 'Run a weekly 20-minute "Show What You Built" huddle where everyone shares one tiny workflow win, one stumble, and one reusable template.' },
        ],
      },
      business: {
        context:
          'You automated your weekly reporting prep and freed up 3 hours every week. Several colleagues say, "That’s great for you, I’m not technical enough for that."',
        prompt: 'How do you respond?',
        options: [
          { score: 1, title: 'Agree and move on', detail: 'Shrug and assume AI tools aren’t for everyone.' },
          { score: 2, title: 'Do their tasks for them', detail: 'Offer to run their reports yourself every week.' },
          { score: 3, title: 'Send them a technical manual', detail: 'Forward vendor documentation and wish them luck.' },
          { score: 4, title: 'Walk through it side-by-side in 15 minutes', detail: 'Show them in plain English how you described the goal—zero coding required—and let them drive the keyboard.' },
          { score: 5, title: 'Show them what THEY can build', detail: 'Sit down for 15 minutes, help them turn one of their own annoying tasks into a simple reusable template, and invite them to demo their win at next week’s team huddle.' },
        ],
      },
    },
  },
];

export const ARCHETYPES: ArchetypeDef[] = [
  {
    id: 'observer',
    stage: 1,
    minScore: 0,
    maxScore: 29,
    title: 'Curious Observer',
    subtitle: 'Stage 1 of 5 · Ready to Spark Daily Momentum',
    headline: 'Your biggest edge right now is curiosity—now turn watching into building.',
    narrative:
      'You recognize AI is reshaping work, yet most of your exposure is still from the sidelines. The great news: you are only one tiny daily habit and one small project away from leaping past 70% of professionals who are still waiting for permission.',
    quote: 'For the things we have to learn before we can do them, we learn by doing them.',
    quoteAuthor: 'Aristotle, Nicomachean Ethics',
  },
  {
    id: 'user',
    stage: 2,
    minScore: 30,
    maxScore: 49,
    title: 'Everyday AI User',
    subtitle: 'Stage 2 of 5 · Ready to Move Beyond Chat',
    headline: 'You have broken the ice—now shift from chatting with AI to building with AI.',
    narrative:
      'You already tap AI for quick tasks and drafting. Your next breakthrough comes from picking one agentic workspace, shipping a small working prototype on a topic you care about, and automating one repetitive weekly chore.',
    quote: 'The journey to becoming an AI champion begins not with mastering AI, but with making AI a part of your everyday life.',
    quoteAuthor: 'Satya Gunampalli',
  },
  {
    id: 'builder',
    stage: 3,
    minScore: 50,
    maxScore: 69,
    title: 'Emerging AI Builder',
    subtitle: 'Stage 3 of 5 · Turning Curiosity Into Working Proof',
    headline: 'You are building real momentum—now connect prototypes to measurable workflows and peers.',
    narrative:
      'You have crossed the most important threshold: you build rather than just watch. Over the next 30 days, focus on turning one ad-hoc win into a verified, repeatable workflow—and sharing what worked (and what failed) so colleagues rise with you.',
    quote: 'The best way to predict the future is to invent it.',
    quoteAuthor: 'Alan Kay',
  },
  {
    id: 'innovator',
    stage: 4,
    minScore: 70,
    maxScore: 84,
    title: 'Workflow Innovator',
    subtitle: 'Stage 4 of 5 · Redesigning How Real Work Happens',
    headline: 'You deliver real workflow leverage—now scale your impact as a multiplier.',
    narrative:
      'You combine strong agentic craft with real operational ROI and sound judgment. Your highest-leverage move over the next 30 days is converting personal wins into governed reusable templates and coaching 3–5 colleagues into builders.',
    quote: 'A successful automation that saves you 30 minutes every day is more valuable than an impressive AI demo that nobody uses.',
    quoteAuthor: 'Satya Gunampalli',
  },
  {
    id: 'champion',
    stage: 5,
    minScore: 85,
    maxScore: 100,
    title: 'AI Transformation Champion',
    subtitle: 'Stage 5 of 5 · Compounding Force Multiplier',
    headline: 'You embody the AI Champion flywheel—now institutionalize compounding capability.',
    narrative:
      'You pair high-agency building with disciplined governance, measurable outcomes, and generous peer enablement. Your next frontier is organizational rewiring: turning isolated team wins into paved-path infrastructure, shared context, and a self-improving culture.',
    quote: 'The true measure of an AI champion is not how many AI tools you know, but how many people you enable.',
    quoteAuthor: 'Satya Gunampalli',
  },
];

export const WEEKEND_PROJECTS: WeekendProject[] = [
  {
    id: 'strategy-simulator',
    title: 'Interactive Business Strategy Simulator',
    skillUnlocked: 'Scenario modeling, executive trade-offs & agentic web prototyping',
    roles: ['executive', 'business', 'product'],
    targetDimensions: ['builder', 'agentic', 'habit'],
    goal: 'Build a clean single-page simulator where leaders adjust 3–4 business levers (adoption rate, cycle time, cost) and see immediate trade-offs.',
    suggestedTool: 'Google Antigravity, Claude Code, or Gemini Canvas (using synthetic/public figures)',
    doneCriteria: 'A live browser simulator you can walk a peer through in 3 minutes without slides.',
  },
  {
    id: 'doc-review-agent',
    title: 'Rubric-Driven Document or Architecture Review Agent',
    skillUnlocked: 'AI evaluation rubrics, structured context & deterministic quality checks',
    roles: ['engineer', 'executive', 'product'],
    targetDimensions: ['judgment', 'agentic', 'workflow'],
    goal: 'Create a structured reviewer that critiques a public RFC, PRD, or strategy memo against 5 explicit criteria and flags missing risks or unverified claims.',
    suggestedTool: 'Claude Projects / Custom Gem / Claude Code with a clear Markdown rubric',
    doneCriteria: 'Tested on 3 sample documents with consistent, actionable critique and zero hallucinated citations.',
  },
  {
    id: 'status-generator',
    title: 'Weekly Executive Status & Blocker Synthesizer',
    skillUnlocked: 'End-to-end workflow automation & signal-over-noise synthesis',
    roles: ['product', 'business', 'executive'],
    targetDimensions: ['workflow', 'habit', 'multiplier'],
    goal: 'Transform messy weekly notes into a crisp 1-page decision brief highlighting Wins, Real Blockers, Trade-Offs, and Next-Week Owners.',
    suggestedTool: 'Enterprise-approved AI assistant with a saved reusable template',
    doneCriteria: 'Cuts weekly prep time by at least 50% and gets shared as a template with 2 teammates.',
  },
  {
    id: 'productivity-dashboard',
    title: 'Personal Workflow & Learning Telemetry Dashboard',
    skillUnlocked: 'Data visualization, baseline tracking & honest ROI measurement',
    roles: ['engineer', 'product', 'business'],
    targetDimensions: ['workflow', 'builder', 'judgment'],
    goal: 'Build a lightweight interactive dashboard tracking your weekly AI experiments, minutes saved, and quality verification scores.',
    suggestedTool: 'Google Antigravity, OpenAI Codex, or Claude Code',
    doneCriteria: 'Tracks at least 5 real experiments with before/after time and quality notes.',
  },
  {
    id: 'onboarding-assistant',
    title: 'Team Onboarding & Playbook Assistant',
    skillUnlocked: 'Knowledge structuring, shared context & capability multiplication',
    roles: ['business', 'product', 'executive', 'engineer'],
    targetDimensions: ['multiplier', 'judgment', 'workflow'],
    goal: 'Organize non-sensitive team FAQs, glossary, and Day-1 checklists into a friendly Q&A helper that answers common ramp-up questions accurately.',
    suggestedTool: 'Enterprise-approved NotebookLM / Custom Assistant with cited sources only',
    doneCriteria: 'Passes 10 real new-hire test questions with accurate citations and is demoed to your team.',
  },
  {
    id: 'learning-assistant',
    title: 'Personal Socratic Learning & Mastery Coach',
    skillUnlocked: 'Context management, personalization & compounding daily habits',
    roles: ['business', 'executive', 'engineer', 'product'],
    targetDimensions: ['habit', 'builder'],
    goal: 'Design a custom AI tutor that quizzes you for 10 minutes a day on a domain you want to master, adapts to mistakes, and tracks weekly growth.',
    suggestedTool: 'Claude, ChatGPT, or Google Gemini custom instructions',
    doneCriteria: 'Used 5 consecutive days with measurable improvement in clarity and speed.',
  },
];

export const INTERACTIVE_BOOKS: InteractiveBook[] = [
  {
    id: 'compounding-human',
    title: 'The Compounding Human',
    cover: coverCompoundingHuman,
    url: 'https://satya-ai-guru.github.io/individual-improvement-flywheel/',
    dimensions: ['habit', 'builder', 'multiplier'],
    roles: ['executive', 'engineer', 'product', 'business'],
    whyRead: 'Master personal improvement flywheels, context stacks, and human-agent feedback loops.',
  },
  {
    id: 'architecture-of-intelligence',
    title: 'The Architecture of Intelligence',
    cover: coverArchitectureOfIntelligence,
    url: 'https://satya-ai-guru.github.io/inside-ai/',
    dimensions: ['habit', 'agentic', 'judgment'],
    roles: ['executive', 'business', 'product', 'engineer'],
    whyRead: 'Plain-English first-principles guide to how models, reasoning, and agent harnesses actually work.',
  },
  {
    id: 'ai-native-enterprise',
    title: 'The AI-Native Enterprise',
    cover: coverAiNativeEnterprise,
    url: 'https://satya-ai-guru.github.io/ai-native-enterprise-playbook/',
    dimensions: ['multiplier', 'workflow'],
    roles: ['executive', 'product', 'business'],
    whyRead: 'Scale personal AI wins into cross-functional pods, cultural rewiring, and enterprise operating models.',
  },
  {
    id: 'enterprise-agentic-ai',
    title: 'Enterprise Agentic AI Architecture',
    cover: coverEnterpriseAgenticAi,
    url: 'https://satya-ai-guru.github.io/enterprise-agentic-ai-architecture/',
    dimensions: ['agentic', 'judgment'],
    roles: ['engineer', 'executive'],
    whyRead: 'Production blueprints for zero-trust agent identity, MCP, HITL guardrails, CI evals, and OpenTelemetry.',
  },
  {
    id: 'engineering-intelligence',
    title: 'Engineering Intelligence',
    cover: coverEngineeringIntelligence,
    url: 'https://satya-ai-guru.github.io/engineering-intelligence/',
    dimensions: ['workflow', 'judgment'],
    roles: ['engineer', 'executive', 'product'],
    whyRead: 'Escape adoption theater with balanced metrics pairing velocity, code survival, quality, and net ROI.',
  },
  {
    id: 'ai-native-startup',
    title: 'The AI-Native Startup',
    cover: coverAiNativeStartup,
    url: 'https://ai-native-startup.cloud.run/index.html',
    dimensions: ['builder', 'agentic'],
    roles: ['engineer', 'product', 'executive', 'business'],
    whyRead: 'Go from 0→1 idea to shipped product with spec-driven multi-agent delivery and lean execution.',
  },
];
