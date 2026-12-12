// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { bindBeforeAfter, bindGallery, bindPairs } from '../src/scripts/gallery';

const captions = ['شاشة البداية', 'المقدمة', 'الكوديك'];

beforeEach(() => {
  document.documentElement.dir = 'rtl';
  // happy-dom may not run <dialog> modally: open and close it by hand, with the close event a browser sends.
  const proto = HTMLDialogElement.prototype as HTMLDialogElement & { showModal: () => void; close: () => void };
  proto.showModal = function (this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  proto.close = function (this: HTMLDialogElement) {
    if (!this.hasAttribute('open')) return;
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
  document.body.innerHTML = `
    <button type="button" class="pair" aria-pressed="false" data-pair>pair</button>
    <div data-gallery>
      ${captions.map((c, i) => `<button type="button" data-shot data-src="/g-${i}.webp" data-caption="${c}">${c}</button>`).join('')}
      <dialog data-lightbox>
        <img data-lb-img alt="" />
        <p data-lb-caption></p>
        <button type="button" data-lb-close>x</button>
        <button type="button" data-lb-prev>prev</button>
        <button type="button" data-lb-next>next</button>
      </dialog>
    </div>`;
});

const dialog = () => document.querySelector<HTMLDialogElement>('[data-lightbox]')!;
const caption = () => document.querySelector('[data-lb-caption]')!.textContent;
const shots = () => [...document.querySelectorAll<HTMLButtonElement>('[data-shot]')];
const key = (k: string) => dialog().dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

describe('bindPairs', () => {
  it('shows the original on a click and the Arabic again on the next', () => {
    bindPairs(document);
    const pair = document.querySelector<HTMLButtonElement>('[data-pair]')!;
    pair.click();
    expect(pair.getAttribute('aria-pressed')).toBe('true');
    expect(pair.classList.contains('on')).toBe(true);
    pair.click();
    expect(pair.getAttribute('aria-pressed')).toBe('false');
    expect(pair.classList.contains('on')).toBe(false);
  });
});

describe('bindGallery', () => {
  it('opens the shot that was clicked, at full size', () => {
    bindGallery(document);
    shots()[1].click();
    expect(dialog().hasAttribute('open')).toBe(true);
    expect(caption()).toBe('المقدمة');
    expect(document.querySelector<HTMLImageElement>('[data-lb-img]')!.getAttribute('src')).toBe('/g-1.webp');
  });

  it('moves with the arrows the Arabic way and wraps around', () => {
    bindGallery(document);
    shots()[1].click();
    key('ArrowLeft');
    expect(caption()).toBe('الكوديك');
    key('ArrowLeft');
    expect(caption()).toBe('شاشة البداية');
    key('ArrowRight');
    expect(caption()).toBe('الكوديك');
    document.querySelector<HTMLButtonElement>('[data-lb-next]')!.click();
    expect(caption()).toBe('شاشة البداية');
  });

  it('closes from its button or a click outside the picture, and gives focus back to the shot', () => {
    bindGallery(document);
    shots()[1].click();
    document.querySelector<HTMLButtonElement>('[data-lb-close]')!.click();
    expect(dialog().hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(shots()[1]);

    shots()[2].click();
    dialog().dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(dialog().hasAttribute('open')).toBe(false);
    expect(document.activeElement).toBe(shots()[2]);
  });
});

describe('bindBeforeAfter', () => {
  it('moves the dividing line with the slider (drag, tap or arrow keys)', () => {
    document.body.innerHTML = `<figure data-ba style="--pos:50%"><input type="range" min="0" max="100" value="50" data-ba-range /></figure>`;
    bindBeforeAfter(document);
    const fig = document.querySelector<HTMLElement>('[data-ba]')!;
    const range = fig.querySelector<HTMLInputElement>('[data-ba-range]')!;
    range.value = '30';
    range.dispatchEvent(new Event('input'));
    expect(fig.style.getPropertyValue('--pos')).toBe('30%');
  });
});
