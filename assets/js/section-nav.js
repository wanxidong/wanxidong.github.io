// Header links that scroll to sections of the homepage, with the current
// section highlighted while scrolling (scrollspy).
(function () {
  var nav = document.getElementById('site-nav');
  var masthead = document.querySelector('.masthead');
  if (!nav || !masthead) return;

  // Header links whose target section exists on this page.
  var entries = [];
  nav.querySelectorAll('a[href*="#"]').forEach(function (link) {
    var id = decodeURIComponent(link.hash.slice(1));
    var section = id && document.getElementById(id);
    if (section) entries.push({ link: link, item: link.parentElement, section: section });
  });
  if (!entries.length) return;

  // The site name acts as "back to top" on the homepage. The theme marks it
  // "selected", which disables clicking, so drop that class here.
  var home = nav.querySelector('.masthead__menu-item--lg');
  if (home) {
    home.classList.remove('selected');
    home.querySelector('a').addEventListener('click', function (e) {
      e.preventDefault();
      history.replaceState(null, '', location.pathname);
      window.scrollTo({ top: 0 });
    });
  }

  // Keep section headings from hiding under the fixed header.
  function setScrollPadding() {
    document.documentElement.style.scrollPaddingTop = (masthead.offsetHeight + 12) + 'px';
  }

  // After a click, the underline jumps straight to the clicked link and stays
  // there while the page scrolls, instead of sliding across every section in
  // between. Normal tracking resumes once the scroll has stopped.
  var clickLock = false;
  var lockTimer = null;
  function holdUntilScrollStops() {
    clearTimeout(lockTimer);
    lockTimer = setTimeout(function () { clickLock = false; }, 150);
  }

  function setActive(current) {
    entries.forEach(function (e) { e.item.classList.toggle('is-active', e === current); });
  }

  // Scroll within the page instead of following the link. The theme builds
  // absolute URLs (site.url + "/#news"), which would reload the page when the
  // site is opened under a different host, e.g. 127.0.0.1 vs localhost.
  // On small screens extra links move into a dropdown; close it after a click.
  entries.forEach(function (e) {
    e.link.addEventListener('click', function (event) {
      event.preventDefault();
      clickLock = true;
      setActive(e);
      holdUntilScrollStops();   // also releases the lock if no scrolling happens
      e.section.scrollIntoView();
      history.pushState(null, '', '#' + e.section.id);
      var hidden = nav.querySelector('.hidden-links');
      var button = nav.querySelector('button');
      if (hidden && button && hidden.contains(e.link) && !hidden.classList.contains('hidden')) {
        button.click();
      }
    });
  });

  function highlight() {
    var offset = masthead.offsetHeight + window.innerHeight * 0.25;
    var current = null;
    entries.forEach(function (e) {
      if (e.section.getBoundingClientRect().top <= offset) current = e;
    });
    // At the very bottom, the last section may be too short to reach the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = entries[entries.length - 1];
    }
    setActive(current);
  }

  var ticking = false;
  function onScroll() {
    if (clickLock) { holdUntilScrollStops(); return; }
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; highlight(); });
  }

  setScrollPadding();
  highlight();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { setScrollPadding(); onScroll(); });
  window.addEventListener('load', function () { setScrollPadding(); highlight(); });
})();
