import type { Answers } from './types.ts';

export type QuestionGroup = [keyof Answers, string, string, Record<string, [string, string?]>];

export const groups: QuestionGroup[] = [
  ['project', 'Project type', 'What are you planning to build?', {
    landing: ['Landing page', 'window'], web: ['Web app', 'app'], internal: ['Dashboard', 'chart'],
    store: ['Online store', 'bag'], ai: ['AI-powered app', 'spark'],
  }],
  ['experience', 'Coding experience', 'Choose the level that feels closest.', {
    none: ['New to coding'], some: ['Some experience'], experienced: ['Experienced'],
  }],
  ['budget', 'Monthly tool budget', 'Development tools only. Hosting and usage are separate.', {
    free: ['Free only'], twenty: ['Up to $20'], hundred: ['Over $20–$100'], flexible: ['Over $100'],
  }],
  ['time', 'Time per week', 'How much time can you spend building?', {
    few: ['A few hours'], ten: ['10–19 hours'], twenty: ['20–35 hours'], full: ['36+ hours'],
  }],
  ['features', 'Features needed', 'Select all that apply.', {
    login: ['User login'], data: ['Saved data'], payments: ['Payments'], ai: ['AI features'],
  }],
  ['resources', 'Resources you have', 'Select anything you already have.', {
    github: ['GitHub account'], domain: ['Domain name'], stripe: ['Stripe account'],
    supabase: ['Supabase account'], key: ['AI API key'], team: ['Team of 2+'],
  }],
];
