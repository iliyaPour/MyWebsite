/**
 * Smooth 3D Perspective Tilt & Glass Specular Glare composable.
 * Updates CSS custom properties inside requestAnimationFrame for 60/120fps performance.
 */
export function useTilt3D(options = {}) {
  const {
    maxTilt = 8,
    liftY = -6,
    scale = 1.02,
  } = options;

  const frameMap = new WeakMap();

  const canTilt = () => {
    if (typeof window === 'undefined') {
      return false;
    }
    const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return hasHover && !reducedMotion;
  };

  const handleTiltMove = (e, customMaxTilt = maxTilt) => {
    const el = e.currentTarget;
    if (!el) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Update spotlight coordinates regardless of tilt support
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);

    if (!canTilt() || rect.width === 0 || rect.height === 0) {
      return;
    }

    const prevFrame = frameMap.get(el);
    if (prevFrame) {
      cancelAnimationFrame(prevFrame);
    }

    const frameId = requestAnimationFrame(() => {
      const percentX = (x / rect.width) - 0.5;
      const percentY = (y / rect.height) - 0.5;

      // Positive percentX tilts right edge back (rotateY positive),
      // Positive percentY tilts bottom edge forward (rotateX negative).
      const rotateY = (percentX * 2 * customMaxTilt).toFixed(2);
      const rotateX = (-percentY * 2 * customMaxTilt).toFixed(2);
      const glareX = ((x / rect.width) * 100).toFixed(1);
      const glareY = ((y / rect.height) * 100).toFixed(1);

      el.classList.add('is-tilting');
      el.style.setProperty('--rx', `${rotateX}deg`);
      el.style.setProperty('--ry', `${rotateY}deg`);
      el.style.setProperty('--ty', `${liftY}px`);
      el.style.setProperty('--sc', `${scale}`);
      el.style.setProperty('--glare-x', `${glareX}%`);
      el.style.setProperty('--glare-y', `${glareY}%`);
      el.style.setProperty('--glare-opacity', '1');
    });

    frameMap.set(el, frameId);
  };

  const handleTiltLeave = (e) => {
    const el = e.currentTarget;
    if (!el) {
      return;
    }

    const prevFrame = frameMap.get(el);
    if (prevFrame) {
      cancelAnimationFrame(prevFrame);
      frameMap.delete(el);
    }

    el.classList.remove('is-tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--sc', '1');
    el.style.setProperty('--glare-opacity', '0');
  };

  return {
    handleTiltMove,
    handleTiltLeave,
  };
}
