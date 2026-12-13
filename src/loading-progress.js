// The HTML shell is the first milestone. Later values describe completed
// startup steps, not elapsed time or a prediction of the remaining network wait.
export function createLoadingProgress(root) {
  const bar = root.querySelector('progress');
  const number = root.querySelector('.br-loading-percent');
  const message = root.querySelector('[role="status"]');
  const retry = root.querySelector('.br-loading-retry');
  const browser = root.ownerDocument.defaultView;
  const reducedMotion = browser.matchMedia('(prefers-reduced-motion: reduce)');
  let target = bar.value;
  let frame;

  function paint(value) {
    bar.value = value;
    number.textContent = value + ' %';
  }

  function advance(value, label) {
    if (root.hidden || value <= target) return;
    target = value;
    message.textContent = label;
    browser.cancelAnimationFrame(frame);
    if (reducedMotion.matches) return paint(value);

    // Interpolate only up to the milestone already reached. Never hold the
    // user on this screen to finish an animation or run the bar on a timer.
    const from = bar.value;
    const start = browser.performance.now();
    function tick(now) {
      const progress = Math.min(1, Math.max(0, now - start) / 220);
      paint(Math.round(from + (value - from) * progress));
      if (progress < 1) frame = browser.requestAnimationFrame(tick);
    }
    frame = browser.requestAnimationFrame(tick);
  }

  function showAccess(mode, busy) {
    const loading = mode === 'loading';
    // Reload is only an option during startup, never while an account action
    // (such as signing out or deleting an account) is writing data.
    retry.hidden = busy;
    if (root.hidden === !loading) return;
    browser.cancelAnimationFrame(frame);
    if (loading) {
      target = 60;
      paint(target);
      message.textContent = 'Comprobando tu sesión…';
    } else if (mode !== 'unavailable' && mode !== 'blocked') {
      paint(100);
    }
    root.hidden = !loading;
  }

  return {advance, showAccess};
}
