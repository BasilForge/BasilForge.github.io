/** "Even the pictures were redrawn": a click (or tap, or Enter) shows the English original in place, and back. */
export function bindPairs(root: ParentNode): void {
  for (const pair of root.querySelectorAll<HTMLButtonElement>('[data-pair]'))
    pair.addEventListener('click', () => {
      const on = !pair.classList.contains('on');
      pair.classList.toggle('on', on);
      pair.setAttribute('aria-pressed', String(on));
    });
}

/** The big before/after slider: its range input (drag, tap or arrow keys) moves the line between the two shots. */
export function bindBeforeAfter(root: ParentNode): void {
  for (const fig of root.querySelectorAll<HTMLElement>('[data-ba]')) {
    const range = fig.querySelector<HTMLInputElement>('[data-ba-range]');
    range?.addEventListener('input', () => fig.style.setProperty('--pos', `${range.value}%`));
  }
}

/**
 * The in-game shots: a click opens one large in the page's <dialog>, the arrows (on screen and on the keyboard) move
 * through them and wrap around, Esc, the close button or a click outside the picture closes it, and the focus goes
 * back to the shot that opened it. On a right-to-left page the left arrow is "next".
 */
export function bindGallery(root: ParentNode): void {
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox]');
  const shots = [...root.querySelectorAll<HTMLElement>('[data-shot]')];
  if (!dialog || !shots.length) return;

  const img = dialog.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lb-caption]')!;
  let current = 0;

  const show = (i: number) => {
    current = (i + shots.length) % shots.length;
    const shot = shots[current];
    img.src = shot.dataset.src ?? '';
    img.alt = shot.dataset.caption ?? '';
    caption.textContent = shot.dataset.caption ?? '';
  };

  shots.forEach((shot, i) =>
    shot.addEventListener('click', () => {
      show(i);
      dialog.showModal();
    }),
  );
  dialog.querySelector('[data-lb-next]')?.addEventListener('click', () => show(current + 1));
  dialog.querySelector('[data-lb-prev]')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-lb-close]')?.addEventListener('click', () => dialog.close());
  // A click on the dialog itself, not on anything inside it, is a click on the dark backdrop around the picture.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const rtl = document.documentElement.dir === 'rtl';
    show(current + ((e.key === 'ArrowLeft') === rtl ? 1 : -1));
  });
  dialog.addEventListener('close', () => shots[current].focus());
}
