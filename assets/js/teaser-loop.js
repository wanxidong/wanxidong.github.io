// Make sure publication teaser videos keep looping.
// The <video> tags already have the `loop` attribute, but some browsers
// (notably Safari, and headless Chrome) occasionally stop on the last frame.
// When a teaser reaches its end, jump back to the start and keep playing.
(function () {
  function restart(v) {
    v.currentTime = 0;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  document.querySelectorAll('.home-pub__media video').forEach(function (v) {
    v.addEventListener('ended', function () { restart(v); });
    v.addEventListener('timeupdate', function () {
      if (v.duration && !v.seeking && v.currentTime >= v.duration - 0.05) restart(v);
    });
  });
})();
