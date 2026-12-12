// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/scripts/music', () => ({ setMusic: vi.fn() }));
import { setMusic } from '../src/scripts/music';
import { bindGate } from '../src/scripts/gate';

beforeEach(() => {
  sessionStorage.clear();
  document.documentElement.className = 'gate';
  document.body.innerHTML = `
    <a class="skip" href="#main">skip</a>
    <header><a href="/">home</a></header>
    <main id="main"><a href="/x">x</a></main>
    <div data-gate tabindex="-1"><button data-gate-enter>enter</button><button data-gate-silent>silent</button></div>`;
});

describe('bindGate', () => {
  it('starts the focus in the entrance and keeps the page behind it out of reach', () => {
    bindGate(document);
    expect(document.activeElement).toBe(document.querySelector('[data-gate]'));
    for (const el of document.querySelectorAll('body > :not([data-gate])')) expect(el.hasAttribute('inert')).toBe(true);
  });

  it('gives the page back and remembers the visit on entering in silence', () => {
    bindGate(document);
    document.querySelector<HTMLButtonElement>('[data-gate-silent]')!.click();
    expect(document.querySelectorAll('[inert]').length).toBe(0);
    expect(sessionStorage.getItem('bf-entered')).toBe('1');
    expect(setMusic).toHaveBeenCalledWith(false);
  });
});
