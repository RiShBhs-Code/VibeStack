import { catalog, type ToolId } from './catalog.ts';
import type { Answers, Budget, BuilderId, Feature, PathwayResult, Project, ReviewerId } from './types.ts';

export const defaults: Answers = {
  project: 'landing', experience: 'none', budget: 'free', time: 'few',
  features: [], resources: [],
};

export const projects: Record<Project, string> = {
  landing: 'Landing or portfolio page',
  web: 'Web app with accounts',
  internal: 'Internal tool or dashboard',
  store: 'Online store',
  ai: 'AI-powered app',
};

export const suggestedFeatures: Record<Project, Feature[]> = {
  landing: [], web: ['login', 'data'], internal: ['login', 'data'],
  store: ['data', 'payments'], ai: ['data', 'ai'],
};

const budgets: Record<Budget, number> = { free: 0, twenty: 20, hundred: 100, flexible: Infinity };

export function generatePathway(answers: Answers): PathwayResult {
  const { project, experience, budget, time, features, resources } = answers;
  const choices: Record<'project' | 'experience' | 'budget' | 'time', string[]> = {
    project: Object.keys(projects), experience: ['none', 'some', 'experienced'],
    budget: Object.keys(budgets), time: ['few', 'ten', 'twenty', 'full'],
  };
  for (const key of Object.keys(choices) as (keyof typeof choices)[]) {
    if (!choices[key].includes(answers[key])) throw new RangeError(`Invalid ${key}`);
  }
  const allowed = {
    features: ['login', 'data', 'payments', 'ai'],
    resources: ['github', 'domain', 'stripe', 'supabase', 'key', 'team'],
  };
  for (const key of ['features', 'resources'] as const) {
    if (!Array.isArray(answers[key]) || answers[key].some(value => !allowed[key].includes(value)) ||
      new Set(answers[key]).size !== answers[key].length) throw new RangeError(`Invalid ${key}`);
  }
  const limit = budgets[budget];
  const terminal = experience === 'experienced' && ['ten', 'twenty', 'full'].includes(time);
  const builderId: BuilderId = experience === 'none'
    ? (limit >= 25 ? 'lovable-pro' : 'lovable')
    : terminal
      ? (limit >= 20 ? 'codex' : 'copilot-cli')
      : (limit >= 10 ? 'copilot-pro' : 'copilot-editor');
  const freeId: BuilderId = builderId.startsWith('lovable') ? 'copilot-editor'
    : terminal ? 'copilot-cli' : 'lovable';
  const freeBuilder = builderId === freeId ? 'copilot-editor' : freeId;
  const reviewId: ReviewerId = limit - catalog[builderId].price >= 20 ? 'claude-code' : 'claude-review';
  const backend = features.length > 0;
  const warnings = [];
  if (features.includes('payments')) warnings.push('Payments need a server to protect secrets and verify transactions.');
  if (features.includes('ai')) warnings.push('Keep AI API keys on a server. API usage may cost extra.');
  if (project === 'store' && !features.includes('payments')) {
    warnings.push('Without payments, your store can display products but cannot take online payments.');
  }
  if (project === 'web' && !features.includes('login')) {
    warnings.push('Without login, the app cannot provide private user accounts.');
  }
  // Rough planning estimates in hours, adjusted for requested features.
  const baseHours = { landing: [10, 25], web: [35, 70], internal: [25, 55], store: [35, 70], ai: [30, 65] }[project];
  const extraHours = features.length * 8;
  const hours = { few: 5, ten: 15, twenty: 27, full: 40 }[time];
  const weeks: [number, number] = [
    Math.max(1, Math.ceil((baseHours[0] + extraHours) / hours)),
    Math.max(1, Math.ceil((baseHours[1] + extraHours) / hours)),
  ];
  const backendTools: ToolId[] = backend ? ['supabase', ...(features.includes('payments') ? ['stripe' as const] : [])] : [];
  const featureText = features.length ? features.map(f => ({ login: 'login', data: 'saved data', payments: 'payments', ai: 'AI features' })[f]).join(', ') : 'no additional features';
  const prompt = `Help me build a ${projects[project].toLowerCase()}.
My idea: [Describe your project here]
Core screens: [List the screens you need]
Features: ${featureText}
Backend: ${backend ? 'Supabase with server functions where needed' : 'None needed for the first version'}
Start by writing a one-page spec and asking me about any gaps. Keep secrets on the server and add tests for important behavior.`;

  return {
    builderId, freeBuilder, reviewId, backendTools, warnings, weeks, prompt,
    why: `This ${catalog[builderId].kind.toLowerCase()} fits your ${experience === 'none' ? 'beginner' : experience} experience and ${budget === 'free' ? 'free-only' : 'selected'} budget.`,
    reuse: [
      ...(resources.includes('github') && builderId.startsWith('copilot') ? ['Use your existing GitHub account for Copilot.'] : []),
      ...(resources.includes('domain') ? ['Connect your existing domain when you deploy.'] : []),
      ...(resources.includes('supabase') && backend ? ['Use your existing Supabase account for the backend.'] : []),
      ...(resources.includes('stripe') && features.includes('payments') ? ['Use your existing Stripe account in test mode.'] : []),
      ...(resources.includes('key') && features.includes('ai') ? ['Store your existing AI API key in a server-side environment variable.'] : []),
      ...(resources.includes('team') ? ['Agree on project rules and a review workflow with your team.'] : []),
    ],
    team: [
      ['Planning and design', builderId], ['Main code', builderId],
      ['Review and debugging', reviewId], ['Interface design', builderId],
    ],
    skills: [
      ['Project spec', true, 'Define the goal and scope before coding.'],
      ['Rules file', true, 'Give every agent consistent project instructions.'],
      ['Testing', true, 'Check important behavior as you build.'],
      ['Security review', backend, 'Review access, inputs and secrets before launch.'],
      ['Frontend design', true, 'Keep screens and interactions consistent.'],
      ['Git workflow', experience !== 'none', 'Save working changes in small commits.'],
    ],
    steps: [
      ['Write the spec', 'Write a one-page spec with the goal, screens and acceptance criteria.',
        `Write a one-page spec for my ${projects[project].toLowerCase()} with ${featureText}. Ask me about missing details and include acceptance criteria.`],
      ['Build the screens', 'Create the first version with sample content and working navigation.',
        'Build the screens described in the spec using sample content. Make navigation and keyboard interaction work. Add tests for the main flow.'],
      [backend ? 'Add data and access' : 'Polish the design', backend
        ? 'Add the requested data and login features. Enforce access rules on the server.'
        : 'Check the layout on mobile and improve keyboard navigation.',
        backend ? 'Add only the backend features in the spec. Keep secrets on the server, enforce access rules and test authorization.'
          : 'Review the screens at mobile and desktop sizes. Improve keyboard navigation and test the main flow.'],
      [features.includes('payments') || features.includes('ai') ? 'Add integrations' : 'Test with users',
        'Test the main flow and fix issues found in an independent review.',
        features.includes('payments') || features.includes('ai')
          ? 'Add the integrations in the spec using test mode where available. Protect API keys, verify webhooks and test failure cases.'
          : 'Test the main flow against the acceptance criteria. Review the changes and fix any issues found.'],
      ['Prepare to deploy', 'Check environment variables, review security and deploy when ready.',
        'Review security and environment variables, run the tests, and explain the deployment steps. Flag any remaining risks before launch.'],
    ],
  };
}

export const starterTree = `project/
├── SPEC.md              # Project goal and scope
├── AGENTS.md            # Instructions for agents
├── docs/
│   ├── decisions.md     # Important decisions
│   ├── progress.md      # Work completed
│   └── prompts.md       # Saved prompts
├── tests/               # Behavior checks
├── .env.example         # Variable names only
└── .gitignore           # Files Git should ignore`;
