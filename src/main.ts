import { catalog, reviewDue, type ToolId } from './catalog.ts';
import { generatePathway, starterTree, suggestedFeatures } from './pathway.ts';
import { icon } from './icons.ts';
import type { Answers, PathwayResult, Project } from './types.ts';
import { nav } from './navigation.ts';

function element<T extends Element>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Missing element: ${selector}`);
  return found;
}

const sections = [
  ['Tool map', 'Your builder and a free alternative', 'grid'],
  ['Agent team', 'The right agent for each task', 'user'],
  ['Recommended combination', 'A primary stack and a free option', 'layers'],
  ['Skills to add', 'What to set up now and what can wait', 'spark'],
  ['Starter folder', 'A planning structure you can copy', 'folder'],
  ['Build plan', 'Steps and prompts to get started', 'route'],
];
const form = element<HTMLFormElement>('#questionnaire');
const resultPanel = element<HTMLElement>('#result-panel');
const announcement = element<HTMLElement>('#announcement');
let lastAnswers: Answers | null = null;
let result: PathwayResult | null = null;

function readAnswers(): Answers {
  const data = new FormData(form);
  return {
    project: String(data.get('project')), experience: String(data.get('experience')), budget: String(data.get('budget')),
    time: String(data.get('time')), features: data.getAll('features').map(String), resources: data.getAll('resources').map(String),
  } as Answers;
}

function preview() {
  resultPanel.innerHTML = `
    <div class="panel-heading flex items-center gap-3">
      <div class="heading-icon purple">${icon('route', 21)}</div>
      <div><h2 id="result-title">Your pathway</h2><p>Your personalized build guide.</p></div>
      <span class="count-badge">Preview</span>
    </div>
    <div class="preview-intro"><strong>Here’s what you’ll get</strong>
      <p>Generate your stack to unlock these six sections.</p></div>
    <ol class="preview-list">${sections.map(([title, description, symbol], i) => `
      <li><span class="section-icon tone-${i}">${icon(symbol, 19)}</span>
        <div><strong>${title}</strong><p>${description}</p></div>
        <span class="section-number">${String(i + 1).padStart(2, '0')}</span></li>`).join('')}</ol>
    <div class="panel-note flex items-start gap-2">${icon('shield', 18)}<span>Keep API keys private and review login and payment code before launch.</span></div>`;
}

const escapeHtml = (value: string): string => value.replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
} as Record<string, string>)[c]);

function toolCard(id: ToolId): string {
  const tool = catalog[id];
  const due = reviewDue(tool.checked, new Date().toISOString().slice(0, 10));
  return `<div class="tool-card"><div class="tool-title flex items-center justify-between gap-2"><strong>${tool.name}</strong>
    <span class="price-badge">${tool.price === null ? 'Usage-based' : tool.price === 0 ? 'Free tier' : `$${tool.price}/month`}</span></div>
    <p>${tool.fit}</p><p>${tool.limits}</p>
    <a href="${tool.url}" target="_blank" rel="noopener noreferrer">Vendor pricing ↗</a>
    <small>Checked ${tool.checked}. Check current pricing on the vendor’s site.${due ? ' Review due.' : ''}</small></div>`;
}

function renderResult(): void {
  const current = result;
  if (!current) return;
  const copyBlock = (id: string, text: string, label: string) => `<div class="copy-block">
    <button class="copy-button" type="button" data-copy="${id}">${icon('copy', 15)} Copy ${label}</button>
    <pre id="copy-${id}" tabindex="-1">${escapeHtml(text)}</pre></div>`;
  const bodies = [
    toolCard(current.builderId) + toolCard(current.freeBuilder) +
      (current.backendTools.length ? `<h4>Backend and integrations</h4>${current.backendTools.map(toolCard).join('')}` : ''),
    `<div class="team-list">${current.team.map(([task, id]) => `<div><strong>${task}</strong>
      <p>${catalog[id].name} · ${catalog[id].price === 0 ? 'Free tier' : 'Paid'}</p></div>`).join('')}</div>`,
    `<div class="combination"><h4>Primary combination</h4><p>${catalog[current.builderId].name} + ${catalog[current.reviewId].name}</p>
      <p>${current.why}</p>${current.reuse.map(note => `<p>${note}</p>`).join('')}</div><div class="combination"><h4>Free combination</h4>
      <p>${catalog[current.freeBuilder].name} + ${catalog['claude-review'].name}</p>
      <p>Use the free allowances and review a redacted diff with a separate provider. Limits may interrupt a build.</p></div>`,
    `<div class="skill-list">${current.skills.map(([name, essential, reason]) => `<div><strong>${name}</strong>
      <span class="skill-badge">${essential ? 'Essential now' : 'Can wait'}</span><p>${reason}</p></div>`).join('')}</div>`,
    `<p>Copy this planning structure into your project.</p>${copyBlock('tree', starterTree, 'folder')}`,
    `<p>Estimated first version · ${current.weeks[0]}${current.weeks[0] === current.weeks[1] ? '' : `–${current.weeks[1]}`} week${current.weeks[1] === 1 ? '' : 's'}.
      This rough estimate uses project scope and representative weekly hours.</p>
      <ol class="build-steps">${current.steps.map(([title, description, prompt], i) => `<li><strong>${title}</strong><p>${description}</p>
        <details class="step-prompt"><summary>View step prompt</summary>${copyBlock(`step-${i}`, prompt, 'prompt')}</details></li>`).join('')}</ol>
      <h4>Starter prompt</h4>${copyBlock('prompt', current.prompt, 'prompt')}`,
  ];
  resultPanel.innerHTML = `
    <div class="panel-heading flex items-center gap-3"><div class="heading-icon purple">${icon('route', 21)}</div>
      <div><h2 id="result-title" tabindex="-1">Your pathway</h2><p>Your personalized build guide.</p></div>
      <span class="count-badge generated">Generated</span></div>
    <p id="stale-notice" class="stale-notice" hidden>Answers changed. Get your stack again to update this pathway.</p>
    <div class="result-actions"><button type="button" class="text-button" id="print-result">${icon('print', 16)} Print pathway</button></div>
    <div class="result-sections">${sections.map(([title, , symbol], i) => `
      <details ${i === 0 ? 'open' : ''}><summary><span class="section-icon tone-${i}">${icon(symbol, 18)}</span>
        <strong>${i + 1}. ${title}</strong>${icon('down', 17)}</summary><div class="section-body">${bodies[i]}</div></details>`).join('')}</div>
    ${current.warnings.map(w => `<p class="warning-notice">${w}</p>`).join('')}
    <div class="panel-note flex items-start gap-2">${icon('shield', 18)}<span>Keep API keys private and review login and payment code before launch.</span></div>`;
}

function updateStaleNotice() {
  if (!result) return;
  const notice = element<HTMLElement>('#stale-notice');
  const stale = JSON.stringify(readAnswers()) !== JSON.stringify(lastAnswers);
  if (stale && notice.hidden) announcement.textContent = 'Answers changed. Generate your stack again to update the pathway.';
  notice.hidden = !stale;
}

form.addEventListener('change', event => {
  if (event.target instanceof HTMLInputElement && event.target.name === 'project') {
    const suggested = suggestedFeatures[event.target.value as Project];
    form.querySelectorAll<HTMLInputElement>('[name="features"]').forEach(input => {
      input.checked = suggested.includes(input.value as typeof suggested[number]);
    });
  }
  updateStaleNotice();
});
form.addEventListener('reset', () => {
  queueMicrotask(updateStaleNotice);
});
form.addEventListener('submit', event => {
  event.preventDefault();
  lastAnswers = readAnswers();
  result = generatePathway(lastAnswers);
  renderResult();
  announcement.textContent = 'Your pathway is ready.';
  element<HTMLElement>('#result-title').focus({ preventScroll: true });
  if (window.matchMedia('(max-width: 1023px)').matches) resultPanel.scrollIntoView({ behavior: 'auto' });
});

let printStates: [HTMLDetailsElement, boolean][] = [];
resultPanel.addEventListener('click', async event => {
  if (!(event.target instanceof Element)) return;
  const copy = event.target.closest<HTMLElement>('[data-copy]');
  if (copy) {
    const pre = element<HTMLElement>(`#copy-${copy.dataset.copy}`);
    try {
      await navigator.clipboard.writeText(pre.textContent ?? '');
      announcement.textContent = 'Copied to clipboard.';
      copy.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      announcement.textContent = 'Text selected. Press Ctrl+C or Command+C to copy.';
      copy.textContent = 'Text selected — copy manually';
    }
  }
  if (event.target.closest('#print-result')) window.print();
});
window.addEventListener('beforeprint', () => {
  printStates = [...resultPanel.querySelectorAll('details')].map(d => [d, d.open]);
  printStates.forEach(([d]) => { d.open = true; });
});
window.addEventListener('afterprint', () => printStates.forEach(([d, open]) => { d.open = open; }));

const themeButton = element<HTMLButtonElement>('#theme-toggle');
function setTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme;
  themeButton.innerHTML = theme === 'dark' ? `${icon('sun', 18)} Light mode` : `${icon('moon', 18)} Dark mode`;
}
setTheme('light');
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

const menu = element<HTMLButtonElement>('.menu-button');
const sidebar = element<HTMLElement>('#sidebar');
const narrow = window.matchMedia('(max-width: 1023px)');
element<HTMLAnchorElement>('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  element<HTMLElement>('#main').focus();
  element<HTMLElement>('#main').scrollIntoView();
});
function closeMenu() {
  const wasOpen = document.body.classList.contains('menu-open');
  document.body.classList.remove('menu-open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  sidebar.inert = narrow.matches;
  if (wasOpen && narrow.matches) menu.focus();
}
menu.addEventListener('click', () => {
  if (document.body.classList.contains('menu-open')) closeMenu();
  else {
    document.body.classList.add('menu-open');
    sidebar.inert = false;
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close navigation');
    sidebar.querySelector('a')?.focus();
  }
});
narrow.addEventListener('change', closeMenu);
document.addEventListener('click', event => {
  if (event.target instanceof Node && document.body.classList.contains('menu-open') &&
    !sidebar.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

element<HTMLElement>('#tools-view').innerHTML = `<div class="view-intro"><div class="eyebrow">Catalog</div>
  <h1>Tool guide</h1><p>Explore the tools used in your recommendations. Prices and limits can change.</p></div>
  <div class="catalog-grid">${(Object.keys(catalog) as ToolId[]).map(toolCard).join('')}</div>`;
element<HTMLElement>('#how-view').innerHTML = `<div class="view-intro"><div class="eyebrow">Getting started</div>
  <h1>How it works</h1><p>VibeStack helps you plan your own AI-assisted build.</p></div>
  <div class="panel how-list">${[
    ['Answer the questionnaire', 'Choose your project type, experience, budget, time and features.'],
    ['Get your stack', 'Generate a pathway with tools, agents and a free option. Recommendations follow the same rules for everyone.'],
    ['Follow the build plan', 'Copy the starter structure and prompts into your own development environment.'],
  ].map(([title, description], i) => `<div><span class="question-number">0${i + 1}</span><div><h2>${title}</h2><p>${description}</p></div></div>`).join('')}
  <a class="primary-button" href="#builder">Open stack builder ${icon('arrow', 18)}</a></div>`;

function route() {
  const requested = location.hash.slice(1);
  const id = nav.some(([key]) => key === requested) ? requested : 'builder';
  document.querySelectorAll<HTMLElement>('[data-route]').forEach(link => {
    if (link.dataset.route === id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  ['builder', 'tools', 'how'].forEach(key => { element<HTMLElement>(`#${key}-view`).hidden = key !== id; });
  const title = nav.find(([key]) => key === id)?.[1] ?? 'Stack builder';
  element<HTMLElement>('#current-page').textContent = title;
  document.title = `${title} | VibeStack`;
  closeMenu();
  window.scrollTo(0, 0);
}
preview();
window.addEventListener('hashchange', route);
route();
