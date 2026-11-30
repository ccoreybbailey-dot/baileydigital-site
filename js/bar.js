/* The phone top bar (560px and below; the CSS decides where it applies).
   At the top of the page the bar holds Blog and the language switch. Once
   the page's key element has left the screen, the bar's button takes their
   place: on the home page the hero's button, on every other page the page
   title. This only sets .is-reading on the bar; the crossfade, and its
   absence with Reduce Motion, are in the page's CSS. No words live here. */
(function () {
  var bar = document.querySelector('.bar');
  var key = document.querySelector('.hero__cta .btn') || document.querySelector('main h1');
  if (!bar || !key) return;

  // On screen means: below the bar, above the bottom of the window, and not
  // faded out (the home page's hero copy fades as the phone lifts).
  function onScreen(el) {
    var r = el.getBoundingClientRect(), top = bar.getBoundingClientRect().bottom;
    if (r.bottom <= top || r.top >= window.innerHeight) return false;
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      if (parseFloat(getComputedStyle(n).opacity) < 0.1) return false;
    }
    return true;
  }
  function update() { bar.classList.toggle('is-reading', !onScreen(key)); }

  // Read after the page's own movement has drawn the frame (two frames on),
  // and once more when scrolling stops.
  var pending = false, settle;
  function queue() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(function () { requestAnimationFrame(function () { pending = false; update(); }); });
    }
    clearTimeout(settle); settle = setTimeout(update, 160);
  }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  addEventListener('load', update);
  update();
})();
