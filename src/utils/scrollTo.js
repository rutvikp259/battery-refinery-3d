let lenisInstance = null;

export function registerLenis(instance) {
  lenisInstance = instance;
}

export function smoothScrollTo(target) {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = typeof target === 'string' ? document.getElementById(target) : target;

  if (!el) {
    if (target === 'top') {
      if (lenisInstance && !reduced) {
        lenisInstance.scrollTo(0, { duration: 0.9 });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      }
    }
    return;
  }

  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(el, { offset: -64, duration: 0.85 });
  } else {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
}
