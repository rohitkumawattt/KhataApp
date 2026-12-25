const HEADER_OFFSET = 72;

let activeAnchorRaf = null;
let wheelController = null;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function cancelAnchorScroll() {
  if (activeAnchorRaf !== null) {
    cancelAnimationFrame(activeAnchorRaf);
    activeAnchorRaf = null;
  }
}

/**
 * Smoothly scroll to a section element or selector using rAF easing
 * (works even when OS/browser disables CSS scroll-behavior: smooth).
 * NOTE: Requires html { scroll-behavior: auto } so per-frame window.scrollTo never double-animates.
 */
export function smoothScrollToSection(selectorOrId, offset = HEADER_OFFSET) {
  if (typeof window === 'undefined' || !selectorOrId) return;

  const id = selectorOrId.startsWith('#') ? selectorOrId.slice(1) : selectorOrId;
  const target = id === 'home' || id === 'top' ? document.body : document.getElementById(id);
  if (!target) return;

  cancelAnchorScroll();
  if (wheelController) {
    wheelController.stop();
  }

  const startY = window.scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const rawTargetY =
    id === 'home' || id === 'top'
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - offset;
  const targetY = Math.round(Math.max(0, Math.min(maxScroll, rawTargetY)));

  const distance = targetY - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo(0, targetY);
    if (wheelController) wheelController.sync(targetY);
    return;
  }

  const duration = Math.min(700, Math.max(380, Math.abs(distance) * 0.35));
  let startTime = null;

  const step = (now) => {
    if (startTime === null) startTime = now;
    const progress = Math.min(1, (now - startTime) / duration);
    const nextY = startY + distance * easeOutCubic(progress);

    window.scrollTo(0, nextY);
    if (wheelController) wheelController.sync(nextY);

    if (progress < 1) {
      activeAnchorRaf = requestAnimationFrame(step);
    } else {
      window.scrollTo(0, targetY);
      if (wheelController) wheelController.sync(targetY);
      activeAnchorRaf = null;
      if (id !== 'home' && id !== 'top' && window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }
    }
  };

  activeAnchorRaf = requestAnimationFrame(step);
}

function hasScrollableAncestor(target) {
  let node = target instanceof Element ? target : target?.parentElement || null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Smooth desktop mouse-wheel scrolling without CSS scroll-behavior conflicts.
 * Leaves trackpads, touch devices, pinch-zoom, and nested scrollables native.
 */
export function enableSmoothWheelScroll() {
  if (typeof window === 'undefined') return () => { };

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = null;
  let lastTime = 0;

  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
    currentY = window.scrollY;
    targetY = window.scrollY;
  };

  const sync = (y) => {
    currentY = y;
    targetY = y;
  };

  wheelController = { stop, sync };

  const tick = (now) => {
    const dt = lastTime ? Math.min(32, now - lastTime) : 16.67;
    lastTime = now;

    const factor = 1 - Math.pow(1 - 0.18, dt / 16.67);
    const diff = targetY - currentY;

    if (Math.abs(diff) <= 0.8) {
      window.scrollTo(0, targetY);
      currentY = targetY;
      rafId = null;
      lastTime = 0;
      return;
    }

    currentY += diff * factor;
    window.scrollTo(0, currentY);
    rafId = requestAnimationFrame(tick);
  };

  const onWheel = (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (hasScrollableAncestor(e.target)) return;

    // Smooth discrete mouse wheel steps; keep fine trackpad events native
    const isDiscreteWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 35;
    if (!isDiscreteWheel) return;

    e.preventDefault();
    cancelAnchorScroll();

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    if (rafId === null) {
      currentY = window.scrollY;
      targetY = window.scrollY;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }

    targetY = Math.max(0, Math.min(maxScroll, targetY + delta));
  };

  const cancelAll = () => {
    cancelAnchorScroll();
    stop();
  };

  const onScroll = () => {
    if (rafId === null && activeAnchorRaf === null) {
      currentY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('mousedown', cancelAll, { passive: true });
  window.addEventListener('touchstart', cancelAll, { passive: true });
  window.addEventListener('keydown', cancelAll, { passive: true });

  return () => {
    cancelAll();
    wheelController = null;
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('mousedown', cancelAll);
    window.removeEventListener('touchstart', cancelAll);
    window.removeEventListener('keydown', cancelAll);
  };
}
