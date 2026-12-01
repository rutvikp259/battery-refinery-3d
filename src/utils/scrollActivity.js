const SETTLE_MS = 110;

let lastEventAt = -1;
let settleTimer = null;
let listenersAttached = false;
const settledSubscribers = new Set();

function notifySettled() {
  settleTimer = null;
  settledSubscribers.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore subscriber cleanup races
    }
  });
}

function handleScrollActivity() {
  lastEventAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (settleTimer !== null) {
    clearTimeout(settleTimer);
  }
  settleTimer = setTimeout(notifySettled, SETTLE_MS);
}

function attachGlobalListeners() {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;
  window.addEventListener('scroll', handleScrollActivity, { passive: true });
  window.addEventListener('wheel', handleScrollActivity, { passive: true });
  window.addEventListener('touchmove', handleScrollActivity, { passive: true });
}

function detachGlobalListeners() {
  if (!listenersAttached || typeof window === 'undefined') return;
  listenersAttached = false;
  window.removeEventListener('scroll', handleScrollActivity);
  window.removeEventListener('wheel', handleScrollActivity);
  window.removeEventListener('touchmove', handleScrollActivity);
  if (settleTimer !== null) {
    clearTimeout(settleTimer);
    settleTimer = null;
  }
}

export function isPageActivelyScrolling() {
  if (lastEventAt < 0 || typeof performance === 'undefined') return false;
  return performance.now() - lastEventAt < SETTLE_MS;
}

export function subscribeScrollSettled(callback) {
  attachGlobalListeners();
  settledSubscribers.add(callback);
  return () => {
    settledSubscribers.delete(callback);
    if (settledSubscribers.size === 0) {
      detachGlobalListeners();
    }
  };
}

/**
 * Automatically resumes any paused 3D stage inside the same <section>
 * whenever the user hits a tour Play button or stage selector control.
 */
export function wakeSection3D(targetEl) {
  const sectionEl = targetEl?.closest?.('section');
  if (sectionEl) {
    sectionEl.dispatchEvent(new CustomEvent('battery:wake-3d'));
  }
}
