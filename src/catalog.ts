// Review vendor pricing and limits every 90 days. Prices are USD per month.
export interface Tool {
  name: string;
  kind: string;
  price: number | null;
  fit: string;
  limits: string;
  url: string;
  checked: string;
}

export const catalog = {
  lovable: {
    name: 'Lovable', kind: 'No-code builder', price: 0,
    fit: 'Build web screens by describing them in plain language.',
    limits: 'Free includes 5 daily build credits, capped at 30 per month. Cloud and AI usage have separate allowances.',
    url: 'https://docs.lovable.dev/introduction/subscription-plans', checked: '2026-12-23',
  },
  'lovable-pro': {
    name: 'Lovable Pro', kind: 'No-code builder', price: 25,
    fit: 'Build web screens with more credits and publishing options.',
    limits: 'Includes daily build credits and a monthly credit tier. Usage can incur extra charges.',
    url: 'https://lovable.dev/pricing', checked: '2026-12-23',
  },
  'copilot-editor': {
    name: 'GitHub Copilot Free', kind: 'AI code editor', price: 0,
    fit: 'Inspect and edit code with agent assistance in VS Code.',
    limits: 'Limited agent usage and automatic model selection. Credits are capped.',
    url: 'https://docs.github.com/en/copilot/get-started/plans', checked: '2026-12-23',
  },
  'copilot-pro': {
    name: 'GitHub Copilot Pro', kind: 'AI code editor', price: 10,
    fit: 'Work in an editor with a choice of models and a larger credit allowance.',
    limits: 'Included AI credits are limited. Extra usage may cost more.',
    url: 'https://docs.github.com/en/copilot/get-started/plans', checked: '2026-12-23',
  },
  'copilot-cli': {
    name: 'GitHub Copilot CLI', kind: 'Terminal agent', price: 0,
    fit: 'Work with an agent in the terminal on an existing repository.',
    limits: 'Free plan has limited agent credits and automatic model selection.',
    url: 'https://docs.github.com/en/copilot/get-started/plans', checked: '2026-12-23',
  },
  codex: {
    name: 'Codex with ChatGPT Plus', kind: 'Terminal agent', price: 20,
    fit: 'Plan, edit and test repository changes from the terminal.',
    limits: 'Plus includes a usage allowance. API-key usage is billed separately.',
    url: 'https://learn.chatgpt.com/docs/pricing', checked: '2026-12-23',
  },
  'claude-review': {
    name: 'Claude Free', kind: 'Review agent', price: 0,
    fit: 'Review a redacted code diff with a different provider.',
    limits: 'Chat usage is limited. Review requires sharing the diff manually and checking suggestions.',
    url: 'https://claude.com/pricing', checked: '2026-12-23',
  },
  'claude-code': {
    name: 'Claude Code', kind: 'Review agent', price: 20,
    fit: 'Review repository changes and run checks from the terminal.',
    limits: 'Claude Pro includes Claude Code with usage limits. API billing is separate.',
    url: 'https://claude.com/pricing', checked: '2026-12-23',
  },
  supabase: {
    name: 'Supabase Free', kind: 'Backend', price: 0,
    fit: 'Add a relational database, sign-in and server functions.',
    limits: 'Free includes 50,000 monthly active users and 1 GB file storage. Projects can pause after inactivity.',
    url: 'https://supabase.com/pricing', checked: '2026-12-23',
  },
  stripe: {
    name: 'Stripe', kind: 'Payments', price: null,
    fit: 'Accept payments through hosted checkout and server-side webhooks.',
    limits: 'Test mode is available. Live transactions incur fees that vary by region and method.',
    url: 'https://stripe.com/pricing', checked: '2026-12-23',
  },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof catalog;

export function reviewDue(checked: string, today: string): boolean {
  return Date.parse(today) - Date.parse(checked) > 90 * 24 * 60 * 60 * 1000;
}
