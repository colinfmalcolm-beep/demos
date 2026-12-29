(function () {
  var el = document.getElementById('wipe');
  if (!el) return;
  var frame = el.querySelector('.frame') || el;

  var pos = 50;
  var dragging = false;
  var raf = 0;
  var seenKey = 'wgf-wipe-nudge-v1';

  function apply(p) {
    pos = Math.max(0, Math.min(100, p));
    var shown = Math.round(pos);
    el.style.setProperty('--pos', pos + '%');
    el.setAttribute('aria-valuenow', String(shown));
    el.setAttribute('aria-valuetext', shown + ' percent before, ' + (100 - shown) + ' percent after');
  }

  function stopNudge() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function frac(clientX) {
    var b = frame.getBoundingClientRect();
    return ((clientX - b.left) / b.width) * 100;
  }

  el.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    stopNudge();
    var b = frame.getBoundingClientRect();
    var fromLine = Math.abs((e.clientX - b.left) - (pos / 100) * b.width);
    if (fromLine > 22) apply(frac(e.clientX));
    dragging = true;
    el.classList.add('dragging', 'is-pointer');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
    try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
    e.preventDefault();
  });

  el.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    apply(frac(e.clientX));
    e.preventDefault();
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    el.classList.remove('dragging');
    try { el.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);

  el.addEventListener('keydown', function (e) {
    var next = null;
    var step = e.shiftKey ? 10 : 5;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = pos - step;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = pos + step;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = 100;
    else if (e.key === 'PageDown') next = pos - 10;
    else if (e.key === 'PageUp') next = pos + 10;
    if (next === null) return;
    el.classList.remove('is-pointer');
    stopNudge();
    apply(next);
    e.preventDefault();
  });

  // Drag fallback for browsers that send touch events without pointer events.
  if (!window.PointerEvent) {
    el.addEventListener('touchstart', function (e) {
      if (!e.touches.length) return;
      el.classList.add('is-pointer');
      stopNudge();
      var b = frame.getBoundingClientRect();
      var x = e.touches[0].clientX;
      var fromLine = Math.abs((x - b.left) - (pos / 100) * b.width);
      if (fromLine > 22) apply(((x - b.left) / b.width) * 100);
      dragging = true;
      el.classList.add('dragging');
      e.preventDefault();
    }, { passive: false });
    el.addEventListener('touchmove', function (e) {
      if (!dragging || !e.touches.length) return;
      apply(frac(e.touches[0].clientX));
      e.preventDefault();
    }, { passive: false });
    el.addEventListener('touchend', function () {
      dragging = false;
      el.classList.remove('dragging');
    });
  }

  // First-view nudge: 50 -> 62 -> 50, once, unless reduced motion is on.
  apply(50);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = window.localStorage.getItem(seenKey) === '1'; } catch (err) {}
  if (reduce || seen) return;
  try { window.localStorage.setItem(seenKey, '1'); } catch (err) {}

  var duration = 1700;
  var start = 0;
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function tick(ts) {
    if (!start) start = ts;
    var t = Math.min(1, (ts - start) / duration);
    var p = t < 0.5 ? 50 + 12 * ease(t * 2) : 62 - 12 * ease((t - 0.5) * 2);
    apply(p);
    if (t < 1) raf = requestAnimationFrame(tick);
    else { raf = 0; apply(50); }
  }
  raf = requestAnimationFrame(tick);
})();
