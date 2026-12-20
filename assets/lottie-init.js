/* Lottie loader — renders every [data-lottie] container with lottie-web.
   Skips animation entirely when the visitor prefers reduced motion. */
(function () {
  'use strict';

  function reduceMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function run() {
    if (typeof window.lottie !== 'function' && typeof window.lottie !== 'object') return false;
    var boxes = document.querySelectorAll('[data-lottie]');
    if (!boxes.length) return true;
    Array.prototype.forEach.call(boxes, function (el) {
      if (el.getAttribute('data-lottie-done')) return;
      el.setAttribute('data-lottie-done', '1');
      if (reduceMotion()) {
        el.classList.add('is-static');
        return;
      }
      var src = el.getAttribute('data-lottie');
      if (el.lottieAnim) { el.lottieAnim.play(); return; }
      window.fetch(src)
        .then(function (r) { return r.json(); })
        .then(function (anim) {
          if (!el.parentNode) return;
          el.lottieAnim = window.lottie.loadAnimation({
            container: el,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: anim
          });
        })
        .catch(function () { el.classList.add('is-static'); });
    });
    return true;
  }

  function ready() {
    if (run()) return;
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (run() || tries > 40) clearInterval(timer);
    }, 250);
    // the SPA builds its sections after this script runs — re-scan when the DOM changes
    if ('MutationObserver' in window) {
      var pending = null;
      new MutationObserver(function () {
        if (pending) return;
        pending = setTimeout(function () { pending = null; run(); }, 120);
      }).observe(document.documentElement, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready);
  } else {
    ready();
  }
})();
