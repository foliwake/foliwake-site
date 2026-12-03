// flow: above the stations, a diagram of how one change goes live, in two scenarios.
// "Edit text": one page is republished, the site code stays still. "Change style": a code release restyles
// every page. The stations list stays the text of record; the diagram is decorative (aria-hidden), the scenario
// buttons and the caption are real. Without JavaScript only the list shows.
import { defineBlock } from '@foliwake/block-kit';

// When each step of one loop starts (ms), then how long the loop lasts before it starts again.
const STEP_AT = [500, 1400, 2400, 3300, 4300, 5200];
const LOOP_MS = 7800;
const LAST_STEP = STEP_AT.length;

/** An element with a class and, optionally, text. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** A small drawn check mark (inline SVG, one stroke). */
function check() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('class', 'flow-check');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M2.5 6.5 5 9 9.5 3');
  svg.append(path);
  return svg;
}

/** A node of the diagram: a slip of paper that is inked when its step `at` is reached. */
function node(className, at, ...children) {
  const slip = el('div', `flow-node ${className}`);
  slip.dataset.at = String(at);
  slip.append(...children);
  return slip;
}

/** A rule between two nodes that fills with ink at step `at`. */
function link(at, className = '') {
  const rule = el('div', `flow-link ${className}`.trim());
  rule.dataset.at = String(at);
  return rule;
}

/** A file card: its name and its lines (the changing line is `.flow-line-change`). */
function fileCard(className, name, label, lines) {
  const card = el('div', `flow-file ${className}`);
  const head = el('span', 'flow-file-head');
  head.append(el('code', 'flow-name', name), el('span', 'flow-label', label));
  card.append(head);
  const pre = el('pre', 'flow-code');
  pre.append(...lines);
  card.append(pre);
  return card;
}

/** A line of a file that swaps from `before` to `after` when its card is inked. */
function swapLine(before, after) {
  const line = el('span', 'flow-line flow-line-change');
  line.append(el('span', 'flow-before', before), el('span', 'flow-after', after));
  return line;
}

function sources(ctx) {
  const content = fileCard('flow-content', 'content/index.md', ctx.t('content'), [
    swapLine(`## ${ctx.t('before')}`, `## ${ctx.t('after')}`),
    el('span', 'flow-line', ctx.t('body')),
  ]);
  const code = fileCard('flow-style', 'styles/styles.css', ctx.t('code'), [
    el('span', 'flow-line', 'h2 {'),
    swapLine('  font-style: normal;', '  font-style: italic;'),
    el('span', 'flow-line', '}'),
  ]);
  const intro = el('span', 'flow-sources-intro');
  intro.append(el('span', 'flow-title', ctx.t('sourcesTitle')), el('span', 'flow-sub', ctx.t('sourcesLine')));
  return node('flow-sources', 1, intro, content, code);
}

function engine(ctx) {
  const preview = el('span', 'flow-row flow-preview');
  preview.dataset.at = '2';
  preview.append(check(), document.createTextNode(ctx.t('preview')));
  const publish = el('span', 'flow-row flow-publish');
  publish.dataset.at = '3';
  publish.append(check(), document.createTextNode(ctx.t('publish')));
  return node('flow-engine', 2, el('span', 'flow-title', ctx.t('foliwake')), preview, publish);
}

function storage(ctx) {
  const stack = el('span', 'flow-releases');
  const fresh = el('span', 'flow-release flow-release-new');
  fresh.append(el('span', 'flow-release-page', ctx.t('releasePage')), el('span', 'flow-release-code', ctx.t('releaseCode')));
  stack.append(fresh, el('span', 'flow-release', ctx.t('releaseOld')));
  return node('flow-storage', 4, el('span', 'flow-title', ctx.t('storage')), el('span', 'flow-sub', ctx.t('storageKind')), stack);
}

function delivery(ctx) {
  return node('flow-delivery', 5, el('span', 'flow-title', ctx.t('delivery')), el('span', 'flow-sub', ctx.t('deliveryKind')));
}

function site(ctx) {
  const page = el('span', 'flow-page');
  const heading = el('span', 'flow-page-heading');
  heading.append(el('span', 'flow-before', ctx.t('before')), el('span', 'flow-after', ctx.t('after')));
  page.append(heading, el('span', 'flow-page-text', ctx.t('body')));
  const pages = el('span', 'flow-pages');
  pages.append(el('span', 'flow-page-behind'), el('span', 'flow-page-behind'), page);
  return node('flow-site', 6, el('span', 'flow-title', ctx.t('site')), pages);
}

/** The scenario buttons (real buttons with a pressed state). */
function controls(ctx) {
  const group = el('div', 'flow-controls');
  group.setAttribute('role', 'group');
  const label = el('span', 'flow-controls-label', ctx.t('controls'));
  label.id = ctx.id('controls');
  group.setAttribute('aria-labelledby', label.id);
  group.append(label);
  for (const [scenario, key] of [['edit', 'editText'], ['style', 'changeStyle']]) {
    const button = el('button', 'flow-button', ctx.t(key));
    button.type = 'button';
    button.dataset.scenario = scenario;
    group.append(button);
  }
  return group;
}

function diagram(ctx) {
  const figure = el('div', 'flow-diagram');
  figure.setAttribute('aria-hidden', 'true');
  // One rule leaves each file card; only the card the scenario changes inks its rule.
  const fromContent = link(2, 'flow-link-content');
  const fromCode = link(2, 'flow-link-code');
  figure.append(sources(ctx), fromContent, fromCode, engine(ctx), link(4), storage(ctx), link(5), delivery(ctx), link(6), site(ctx));
  return figure;
}

/** Plays the loop, pauses off screen or in a hidden tab, and shows the end state for reduced motion. */
function player(stage, ctx) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const timers = [];
  let visible = false;

  const show = (step) => {
    stage.dataset.step = String(step);
    for (const part of stage.querySelectorAll('[data-at]')) {
      part.classList.toggle('is-on', Number(part.dataset.at) <= step);
    }
  };
  const stop = () => timers.splice(0).forEach(clearTimeout);
  // A new round starts like a fresh proof: the diagram snaps back to blank and fades in, instead of every
  // change running backwards.
  const restart = () => {
    const replay = stage.dataset.step !== '0';
    stage.classList.add('is-resetting');
    show(0);
    void stage.offsetWidth;
    stage.classList.remove('is-resetting');
    if (replay) {
      stage.querySelector('.flow-diagram')?.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 400, easing: 'ease-out' });
    }
  };
  const loop = () => {
    stop();
    restart();
    STEP_AT.forEach((at, index) => timers.push(setTimeout(() => show(index + 1), at)));
    timers.push(setTimeout(loop, LOOP_MS));
  };
  const play = () => {
    if (reduced.matches) { stop(); show(LAST_STEP); return; }
    if (visible && !document.hidden) loop();
    else stop();
  };

  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; play(); });
  observer.observe(stage);
  ctx.on(document, 'visibilitychange', play);
  ctx.on(reduced, 'change', play);
  ctx.signal.addEventListener('abort', () => { stop(); observer.disconnect(); });
  show(reduced.matches ? LAST_STEP : 0);
  return play;
}

export default defineBlock('flow', (fields, ctx) => {
  const stage = el('div', 'flow-stage-area');
  const caption = el('p', 'flow-caption');
  caption.setAttribute('aria-live', 'polite');
  stage.append(controls(ctx), diagram(ctx), caption);
  const title = ctx.field('title');
  if (title) title.after(stage);
  else ctx.root.prepend(stage);

  const play = player(stage, ctx);
  const choose = (scenario) => {
    stage.dataset.scenario = scenario;
    for (const button of stage.querySelectorAll('.flow-button')) {
      button.setAttribute('aria-pressed', String(button.dataset.scenario === scenario));
    }
    caption.textContent = ctx.t(scenario === 'edit' ? 'captionEdit' : 'captionStyle');
    play();
  };
  choose('edit');
  ctx.on('click', '.flow-button', (event, button) => choose(button.dataset.scenario));
  return () => stage.remove();
});
