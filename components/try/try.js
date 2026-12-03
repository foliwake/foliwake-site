// try: each command gets a copy button; a trailing shell comment ("  # …") is set apart and never copied.
// Without JavaScript the commands stay plain, selectable text.
import { defineBlock } from '@foliwake/block-kit';

const COMMENT = /\s{2,}(#.*)$/;
const RESET_AFTER_MS = 1800;

/** Splits "cmd  # note" into the command and its comment (or null). */
function splitComment(text) {
  const match = text.match(COMMENT);
  if (!match) return { command: text.trim(), comment: null };
  return { command: text.slice(0, match.index).trim(), comment: match[1] };
}

/** Wraps the comment of a <code> in a span, so it can be styled apart. */
function markComment(code, comment) {
  const span = document.createElement('span');
  span.className = 'try-comment';
  span.textContent = comment;
  code.textContent = code.textContent.replace(COMMENT, '');
  code.append(' ', span);
}

function copyButton(command, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'try-copy';
  button.dataset.command = command;
  button.textContent = label;
  button.setAttribute('aria-label', `${label}: ${command}`);
  return button;
}

/** One live region per block: screen readers announce it, unlike a changed button label. */
function statusRegion(root) {
  const status = document.createElement('p');
  status.className = 'try-status';
  status.setAttribute('role', 'status');
  root.append(status);
  return status;
}

function enhanceItem(item, ctx) {
  const code = item.querySelector('code');
  if (!code) return;
  const { command, comment } = splitComment(code.textContent);
  if (comment) markComment(code, comment);
  item.append(copyButton(command, ctx.t('copy')));
}

/** Shows `key` on the button for a moment, then the copy label again. */
function flash(button, ctx, key, status) {
  button.textContent = ctx.t(key);
  status.textContent = `${ctx.t(key)}: ${button.dataset.command}`;
  button.setAttribute('aria-label', `${ctx.t(key)}: ${button.dataset.command}`);
  button.dataset.state = key;
  clearTimeout(Number(button.dataset.timer));
  const timer = setTimeout(() => {
    button.textContent = ctx.t('copy');
    button.setAttribute('aria-label', `${ctx.t('copy')}: ${button.dataset.command}`);
    delete button.dataset.state;
  }, RESET_AFTER_MS);
  button.dataset.timer = String(timer);
}

async function copy(button, ctx, status) {
  try {
    await navigator.clipboard.writeText(button.dataset.command);
    flash(button, ctx, 'copied', status);
  } catch {
    flash(button, ctx, 'failed', status);
  }
}

export default defineBlock('try', (fields, ctx) => {
  const list = ctx.field('commands');
  for (const item of list?.querySelectorAll('[data-item]') ?? []) enhanceItem(item, ctx);
  const status = statusRegion(ctx.root);
  ctx.on('click', '.try-copy', (event, button) => copy(button, ctx, status));
});
