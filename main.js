/* ==========================================================================
   main.js — small enhancements. You shouldn't need to edit this file.
   Three jobs: (1) mobile menu, (2) draw the hero waveform, (3) set the year.
   ========================================================================== */

/* ---- 1. MOBILE MENU TOGGLE --------------------------------------------- */
(function () {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  // Close the menu after tapping a link
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();

/* ---- 2. HERO WAVEFORM --------------------------------------------------
   Builds a repeating arterial-pressure-style trace and feeds it to the SVG
   path in the hero. It's purely decorative; if anything fails, the page is
   still perfectly fine.
------------------------------------------------------------------------- */
(function () {
  var path = document.getElementById("tracePath");
  if (!path) return;

  var WIDTH = 1200;     // matches the SVG viewBox width
  var BASE = 120;       // baseline (resting) y-position
  var PERIOD = 150;     // pixels per heartbeat
  var d = "M0 " + BASE;

  // Build one pulse per period across the full width.
  for (var x = 0; x <= WIDTH; x += PERIOD) {
    var p = x;
    // flat diastole
    d += " L" + (p + 78) + " " + BASE;
    // sharp systolic upstroke to the peak
    d += " C" + (p + 90) + " " + BASE + " " + (p + 96) + " 36 " + (p + 108) + " 36";
    // fall toward the dicrotic notch
    d += " C" + (p + 118) + " 36 " + (p + 122) + " 96 " + (p + 130) + " 98";
    // small dicrotic bump, then back to baseline
    d += " C" + (p + 136) + " 92 " + (p + 140) + " 90 " + (p + 146) + " 104";
    d += " C" + (p + 149) + " 110 " + (p + 150) + " " + BASE + " " + (p + 150) + " " + BASE;
  }

  path.setAttribute("d", d);
})();

/* ---- 3. FOOTER YEAR ----------------------------------------------------- */
(function () {
  var el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
})();
