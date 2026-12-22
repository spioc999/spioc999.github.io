import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../web/theme.js', import.meta.url), 'utf8');
const BG = { dark: '#0a0d14', light: '#d8dee9' };

// Runs theme.js on a page with just the parts it touches. `theme` is what the inline <head> script left in data-theme.
function load(theme) {
  const root = { dataset: theme ? { theme } : {} };
  const meta = { content: BG.dark };
  const toggle = {
    setAttribute(name, value) { this[name] = value; },
    removeAttribute() {},
    addEventListener(_, listener) { this.click = listener; },
  };
  vm.runInNewContext(source, {
    document: { documentElement: root, getElementById: () => toggle, querySelector: () => meta },
    getComputedStyle: () => ({ getPropertyValue: () => ` ${BG[root.dataset.theme] ?? BG.dark}` }),
    localStorage: { setItem() { throw new Error('storage is blocked'); } },
  });
  return { root, meta, toggle };
}

test('the first click goes light when blocked storage left no theme', () => {
  const { root, toggle } = load(undefined);
  toggle.click();
  assert.equal(root.dataset.theme, 'light');
  assert.equal(toggle['aria-checked'], 'false');
  toggle.click();
  assert.equal(root.dataset.theme, 'dark');
});

test('the browser bar takes the background of the theme, at load and after a click', () => {
  const { meta, toggle } = load('light');
  assert.equal(meta.content, BG.light);
  toggle.click();
  assert.equal(meta.content, BG.dark);
});
