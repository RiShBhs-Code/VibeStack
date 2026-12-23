import type { ToolId } from './catalog.ts';

export type Project = 'landing' | 'web' | 'internal' | 'store' | 'ai';
export type Experience = 'none' | 'some' | 'experienced';
export type Budget = 'free' | 'twenty' | 'hundred' | 'flexible';
export type Time = 'few' | 'ten' | 'twenty' | 'full';
export type Feature = 'login' | 'data' | 'payments' | 'ai';
export type Resource = 'github' | 'domain' | 'stripe' | 'supabase' | 'key' | 'team';
export type BuilderId = 'lovable' | 'lovable-pro' | 'copilot-editor' | 'copilot-pro' | 'copilot-cli' | 'codex';
export type ReviewerId = 'claude-review' | 'claude-code';

export interface Answers {
  project: Project;
  experience: Experience;
  budget: Budget;
  time: Time;
  features: Feature[];
  resources: Resource[];
}

export interface PathwayResult {
  builderId: BuilderId;
  freeBuilder: BuilderId;
  reviewId: ReviewerId;
  backendTools: ToolId[];
  warnings: string[];
  weeks: [number, number];
  prompt: string;
  why: string;
  reuse: string[];
  team: [string, ToolId][];
  skills: [string, boolean, string][];
  steps: [string, string, string][];
}
