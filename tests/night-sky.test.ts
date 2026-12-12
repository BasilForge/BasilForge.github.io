// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { startNightSky } from '../src/scripts/night-sky';

describe('startNightSky', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps one drawing loop when the tab is hidden and shown again', () => {
    // The frames waiting for the screen, as the browser keeps them: a hidden tab holds them until it is shown.
    const waiting = new Map<number, FrameRequestCallback>();
    let id = 0;
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => (waiting.set(++id, cb), id));
    vi.stubGlobal('cancelAnimationFrame', (n: number) => waiting.delete(n));
    const drawFrame = () => {
      const due = [...waiting.values()];
      waiting.clear();
      due.forEach((cb) => cb(performance.now()));
    };
    const noop = () => {};
    const ctx = { setTransform: noop, clearRect: noop, beginPath: noop, arc: noop, fill: noop, createRadialGradient: () => ({ addColorStop: noop }) };
    startNightSky({ getContext: () => ctx } as unknown as HTMLCanvasElement);
    drawFrame();

    let hidden = false;
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden });
    for (let i = 0; i < 3; i++) {
      hidden = true;
      document.dispatchEvent(new Event('visibilitychange'));
      hidden = false;
      document.dispatchEvent(new Event('visibilitychange'));
    }
    expect(waiting.size).toBe(1);
    drawFrame();
    expect(waiting.size).toBe(1);
  });
});
