import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, reviewDue } from '../src/catalog.ts';
import { defaults, generatePathway, starterTree } from '../src/pathway.ts';

test('recommendations are deterministic across experience, budget and time', () => {
  for (const experience of ['none', 'some', 'experienced'] as const) {
    for (const budget of ['free', 'twenty', 'hundred', 'flexible'] as const) {
      for (const time of ['few', 'ten', 'twenty', 'full'] as const) {
        const answers = { ...defaults, experience, budget, time };
        const result = generatePathway(answers);
        assert.deepEqual(result, generatePathway(answers));
        assert.equal(catalog[result.freeBuilder].price, 0);
        assert.notEqual(result.builderId, result.freeBuilder);
        assert.ok(['claude-review', 'claude-code'].includes(result.reviewId));
        if (budget === 'free') assert.equal(catalog[result.builderId].price, 0);
        if (budget === 'twenty') assert.ok(catalog[result.builderId].price + catalog[result.reviewId].price <= 20);
        assert.ok(result.weeks[0] <= result.weeks[1]);
      }
    }
  }
});

test('builder selection follows the experience and time rules', () => {
  assert.equal(generatePathway(defaults).builderId, 'lovable');
  assert.equal(generatePathway({ ...defaults, experience: 'some' }).builderId, 'copilot-editor');
  assert.equal(generatePathway({ ...defaults, experience: 'experienced', time: 'few' }).builderId, 'copilot-editor');
  assert.equal(generatePathway({ ...defaults, experience: 'experienced', time: 'ten' }).builderId, 'copilot-cli');
  assert.equal(generatePathway({ ...defaults, experience: 'experienced', time: 'ten', budget: 'twenty' }).builderId, 'codex');
});

test('features add a backend, warnings and compatible existing resources', () => {
  const result = generatePathway({
    ...defaults, project: 'store', features: ['payments', 'ai'], resources: ['supabase', 'stripe'],
  });
  assert.deepEqual(result.backendTools, ['supabase', 'stripe']);
  assert.equal(result.reuse.length, 2);
  assert.equal(result.warnings.length, 2);
  assert.match(result.prompt, /Supabase/);
  assert.deepEqual(generatePathway(defaults).backendTools, []);
  assert.match(starterTree, /AGENTS.md/);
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
