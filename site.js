(function () {
  var figs = document.querySelectorAll('.pipeline');
  if (!figs.length) return;
  if (!('IntersectionObserver' in window)) { figs.forEach(function (f) { f.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  figs.forEach(function (f) { io.observe(f); });
})();
