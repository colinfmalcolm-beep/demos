// Show the sticky call bar once the hero call button has scrolled out of view.
(function () {
  var bar = document.getElementById('callbar');
  var heroCall = document.querySelector('.hero-call');
  if (!bar || !heroCall || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      bar.classList.toggle('is-visible', !entry.isIntersecting);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  io.observe(heroCall);
})();
