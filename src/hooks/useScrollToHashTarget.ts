import { useEffect } from 'react';

const SETTLE_TIMEOUT_MS = 8000;
const USER_INTERRUPT_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;

export function useScrollToHashTarget(ready: boolean) {
  useEffect(() => {
    if (!ready) return;

    const targetId = window.location.hash.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    const alignToTarget = () => target.scrollIntoView({ behavior: 'auto', block: 'start' });
    alignToTarget();

    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
      USER_INTERRUPT_EVENTS.forEach((event) => window.removeEventListener(event, stop));
    };

    const observer = new ResizeObserver(alignToTarget);
    observer.observe(document.body);
    USER_INTERRUPT_EVENTS.forEach((event) => window.addEventListener(event, stop, { passive: true }));
    const timeoutId = window.setTimeout(stop, SETTLE_TIMEOUT_MS);

    return stop;
  }, [ready]);
}
