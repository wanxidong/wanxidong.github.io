// Keep a mouse text selection inside the region where it started.
//
// The sidebar comes before the main text in the page source, and the two sit
// side by side with a gap in between. Browsers order a selection by source
// order, so dragging from one side into the other (e.g. past the end of
// "University of Pennsylvania" in the sidebar, or left of a paragraph into the
// sidebar) selects everything in between. While the mouse is down, this
// clamps the drag point into the starting region at the same height, so the
// selection stops at that line instead.
(function () {
  var REGIONS = '.sidebar, .page, .masthead, .page__footer';

  function regionOf(node) {
    var el = node && (node.nodeType === 1 ? node : node.parentElement);
    return el ? el.closest(REGIONS) : null;
  }

  function caretAt(x, y) {
    if (document.caretRangeFromPoint) {
      var r = document.caretRangeFromPoint(x, y);
      return r && { node: r.startContainer, offset: r.startOffset };
    }
    if (document.caretPositionFromPoint) {
      var p = document.caretPositionFromPoint(x, y);
      return p && { node: p.offsetNode, offset: p.offset };
    }
    return null;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  var dragging = false;
  var region = null;
  var lastX = 0;
  var lastY = 0;
  var startX = 0;
  var startY = 0;
  var moved = false;     // the mouse actually dragged (not just a click)

  // Move the selection's moving end back into `region`, using the last mouse
  // position pushed inside the region's box.
  function keepInRegion() {
    // Only fix selections made by this drag: a plain click (e.g. on a header
    // link while some text elsewhere is still selected) must not touch the
    // existing selection.
    if (!moved) return;
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || !sel.anchorNode) return;
    if (regionOf(sel.anchorNode) !== region) return;   // selection started elsewhere
    if (regionOf(sel.focusNode) === region) return;

    var box = region.getBoundingClientRect();
    var x = clamp(lastX, box.left + 1, box.right - 2);
    var y = clamp(lastY, box.top + 1, box.bottom - 2);
    var caret = caretAt(x, y);
    if (!caret || regionOf(caret.node) !== region) return;
    sel.setBaseAndExtent(sel.anchorNode, sel.anchorOffset, caret.node, caret.offset);
  }

  document.addEventListener('mousedown', function (e) {
    if (e.button !== 0) return;
    region = regionOf(e.target);
    dragging = !!region;
    moved = false;
    lastX = startX = e.clientX;
    lastY = startY = e.clientY;
  });

  document.addEventListener('mousemove', function (e) {
    if (!dragging) return;
    lastX = e.clientX;
    lastY = e.clientY;
    if (Math.abs(lastX - startX) + Math.abs(lastY - startY) > 4) moved = true;
  });

  document.addEventListener('mouseup', function () {
    if (dragging) keepInRegion();
    dragging = false;
  });

  document.addEventListener('selectionchange', function () {
    if (dragging) keepInRegion();
  });
})();
