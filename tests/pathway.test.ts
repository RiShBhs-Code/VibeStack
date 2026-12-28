import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, reviewDue } from '../src/catalog.ts';
import { defaults, generatePathway, projects, starterTree } from '../src/pathway.ts';
import type { Budget, Experience, Feature, Project, Resource, Time } from '../src/types.ts';

const experiences: Experience[] = ['none', 'some', 'experienced'];
const budgets: Budget[] = ['free', 'twenty', 'hundred', 'flexible'];
const times: Time[] = ['few', 'ten', 'twenty', 'full'];
const features: Feature[] = ['login', 'data', 'payments', 'ai'];
const resources: Resource[] = ['github', 'domain', 'stripe', 'supabase', 'key', 'team'];
const budgetLimits: Record<Budget, number> = { free: 0, twenty: 20, hundred: 100, flexible: Infinity };

function subsets<T>(values: T[]): T[][] {
  return Array.from({ length: 1 << values.length }, (_, mask) => values.filter((_, index) => mask & (1 << index)));
}

test('builder and reviewer rules hold across every experience, budget and time combination', () => {
  for (const experience of experiences) {
    for (const budget of budgets) {
      for (const time of times) {
        const answers = { ...defaults, experience, budget, time };
        const result = generatePathway(answers);
        assert.deepEqual(result, generatePathway(answers));
        const terminal = experience === 'experienced' && time !== 'few';
        const expectedBuilder = experience === 'none'
          ? (budget === 'hundred' || budget === 'flexible' ? 'lovable-pro' : 'lovable')
          : terminal
            ? (budget === 'free' ? 'copilot-cli' : 'codex')
            : budget === 'free' ? 'copilot-editor' : 'copilot-pro';
        assert.equal(result.builderId, expectedBuilder, `${experience}, ${budget}, ${time}`);
        const remainingBudget = budgetLimits[budget] - catalog[result.builderId].price!;
        assert.equal(result.reviewId, remainingBudget >= 20 ? 'claude-code' : 'claude-review');
        const freeCandidate = result.builderId.startsWith('lovable') ? 'copilot-editor'
          : terminal ? 'copilot-cli' : 'lovable';
        const expectedFreeBuilder = result.builderId === freeCandidate ? 'copilot-editor' : freeCandidate;
        assert.equal(result.freeBuilder, expectedFreeBuilder);
        assert.equal(catalog[result.freeBuilder].price, 0);
        assert.ok(catalog[result.freeBuilder].fit && catalog[result.freeBuilder].limits);
        assert.notEqual(result.builderId, result.freeBuilder);
        assert.ok(result.reviewId.startsWith('claude'));
        if (budget === 'free') assert.equal(catalog[result.builderId].price, 0);
        if (budget !== 'flexible') {
          assert.ok(catalog[result.builderId].price! + catalog[result.reviewId].price! <= budgetLimits[budget]);
        }
        assert.ok(result.weeks[0] <= result.weeks[1]);
        assert.equal(result.team[2][1], result.reviewId);
        assert.equal(result.team[0][1], result.builderId);
        assert.equal(result.team[1][1], result.builderId);
        assert.equal(result.team[3][1], result.builderId);
      }
    }
  }
});

test('every feature and owned-resource combination gets the correct backend, warnings and reuse notes', () => {
  const featureSets = subsets(features);
  const resourceSets = subsets(resources);
  for (const project of Object.keys(projects) as Project[]) {
    for (const selectedFeatures of featureSets) {
      for (const ownedResources of resourceSets) {
        const result = generatePathway({
          ...defaults, project, experience: 'some', features: selectedFeatures, resources: ownedResources,
        });
        const needsBackend = selectedFeatures.length > 0;
        assert.deepEqual(result.backendTools, needsBackend
          ? ['supabase', ...(selectedFeatures.includes('payments') ? ['stripe'] : [])]
          : []);
        const expectedWarnings = [
          ...(selectedFeatures.includes('payments') ? ['Payments need a server to protect secrets and verify transactions.'] : []),
          ...(selectedFeatures.includes('ai') ? ['Keep AI API keys on a server. API usage may cost extra.'] : []),
          ...(project === 'store' && !selectedFeatures.includes('payments')
            ? ['Without payments, your store can display products but cannot take online payments.'] : []),
          ...(project === 'web' && !selectedFeatures.includes('login')
            ? ['Without login, the app cannot provide private user accounts.'] : []),
        ];
        assert.deepEqual(result.warnings, expectedWarnings);
        assert.deepEqual(result.reuse, [
          ...(ownedResources.includes('github') && result.builderId.startsWith('copilot')
            ? ['Use your existing GitHub account for Copilot.'] : []),
          ...(ownedResources.includes('domain') ? ['Connect your existing domain when you deploy.'] : []),
          ...(ownedResources.includes('supabase') && needsBackend
            ? ['Use your existing Supabase account for the backend.'] : []),
          ...(ownedResources.includes('stripe') && selectedFeatures.includes('payments')
            ? ['Use your existing Stripe account in test mode.'] : []),
          ...(ownedResources.includes('key') && selectedFeatures.includes('ai')
            ? ['Store your existing AI API key in a server-side environment variable.'] : []),
          ...(ownedResources.includes('team') ? ['Agree on project rules and a review workflow with your team.'] : []),
        ]);
        if (selectedFeatures.length) assert.match(result.prompt, /Supabase with server functions/);
        else assert.match(result.prompt, /Backend: None needed/);
      }
    }
  }
});

test('time estimates include project scope, features and weekly hours', () => {
  const baseHours: Record<Project, [number, number]> = {
    landing: [10, 25], web: [35, 70], internal: [25, 55], store: [35, 70], ai: [30, 65],
  };
  const weeklyHours: Record<Time, number> = { few: 5, ten: 15, twenty: 27, full: 40 };
  for (const project of Object.keys(projects) as Project[]) {
    for (const selectedFeatures of subsets(features)) {
      for (const time of times) {
        const result = generatePathway({ ...defaults, project, features: selectedFeatures, time });
        const expected: [number, number] = [
          Math.max(1, Math.ceil((baseHours[project][0] + selectedFeatures.length * 8) / weeklyHours[time])),
          Math.max(1, Math.ceil((baseHours[project][1] + selectedFeatures.length * 8) / weeklyHours[time])),
        ];
        assert.deepEqual(result.weeks, expected, `${project}, ${selectedFeatures.join(',')}, ${time}`);
      }
    }
  }
});

test('conflicting answers are explained and invalid answers are rejected', () => {
  assert.match(generatePathway({ ...defaults, project: 'store' }).warnings[0], /payments/);
  // @ts-expect-error Runtime callers can still supply invalid values.
  assert.throws(() => generatePathway({ ...defaults, budget: 'unknown' }), RangeError);
  // @ts-expect-error Runtime callers can still supply invalid values.
  assert.throws(() => generatePathway({ ...defaults, features: ['unknown'] }), RangeError);
  assert.throws(() => generatePathway({ ...defaults, features: ['data', 'data'] }), RangeError);
});

test('catalog entries have pricing, source links and review dates', () => {
  for (const tool of Object.values(catalog)) {
    assert.ok(tool.price === null || (Number.isFinite(tool.price) && tool.price >= 0));
    assert.equal(new URL(tool.url).protocol, 'https:');
    assert.match(tool.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Number.isFinite(Date.parse(tool.checked)));
    assert.ok(tool.fit && tool.limits);
  }
  assert.equal(reviewDue('2026-01-01', '2026-04-01'), false);
  assert.equal(reviewDue('2026-01-01', '2026-04-02'), true);
});

test('each build step includes a copy-ready prompt', () => {
  assert.ok(generatePathway(defaults).steps.every(([, , prompt]) => prompt.length > 0));
});

test('starter folder includes the agent rules file', () => {
  assert.match(starterTree, /AGENTS\.md/);
});
