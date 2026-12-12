import { setMusic } from './music';

/**
 * The entrance on a visit's first page (html.gate): browsers keep a site silent until the visitor's first click, so
 * the first click is the way in, and the music starts with it (or not: "enter without sound"). Until then the page
 * behind it is inert and the focus starts in it, so the keyboard and screen readers meet the entrance first. Entering
 * is remembered for the visit (sessionStorage).
 */
export function bindGate(doc: Document): void {
  const gate = doc.querySelector<HTMLElement>('[data-gate]');
  if (!gate || !doc.documentElement.classList.contains('gate')) return;
  const behind = [...doc.body.children].filter((el) => el !== gate);
  behind.forEach((el) => el.setAttribute('inert', ''));
  gate.focus();
  const enter = (withMusic: boolean) => {
    try {
      sessionStorage.setItem('bf-entered', '1');
    } catch {
      // storage blocked: the entrance may show again on a reload
    }
    behind.forEach((el) => el.removeAttribute('inert'));
    setMusic(withMusic);
    gate.classList.add('leaving');
    setTimeout(() => doc.documentElement.classList.remove('gate'), 600);
  };
  gate.querySelector('[data-gate-enter]')?.addEventListener('click', () => enter(true));
  gate.querySelector('[data-gate-silent]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    enter(false);
  });
  gate.addEventListener('click', (e) => {
    if (e.target === gate) enter(true);
  });
}
