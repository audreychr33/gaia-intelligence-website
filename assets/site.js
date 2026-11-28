"use strict";
for (const element of document.querySelectorAll("#y, #year")) {
  element.textContent = new Date().getFullYear();
}
for (const button of document.querySelectorAll("[data-copy]")) {
  // An icon button: on success it shows a tick for two seconds and announces "Copied" to screen readers.
  const label = button.getAttribute("aria-label");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.classList.add("done");
      button.setAttribute("aria-label", button.dataset.done);
      button.title = button.dataset.done;
      setTimeout(() => { button.classList.remove("done"); button.setAttribute("aria-label", label); button.title = label; }, 2000);
    } catch (error) {
      window.getSelection().selectAllChildren(button.previousElementSibling);
    }
  });
}

// Ter-AX menu: closes on a click outside or on Escape (27/11/2026)
for (const menu of document.querySelectorAll(".nav-drop")) {
  document.addEventListener("click", (event) => { if (menu.open && !menu.contains(event.target)) menu.open = false; });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  for (const link of menu.querySelectorAll(".drop-panel a")) link.addEventListener("click", () => { menu.open = false; });
}

/* product video: plays muted when in view (not with reduced motion), click or button to pause/play, no download menu */
(function () {
  var v = document.querySelector('[data-tour-video]'); if (!v) return;
  var b = v.parentNode.querySelector('.tour-play'), userPaused = false;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sync() { var on = !v.paused; b.classList.toggle('playing', on); b.setAttribute('aria-label', b.getAttribute(on ? 'data-label-pause' : 'data-label-play')); }
  function toggle() { if (v.paused) { userPaused = false; v.play(); } else { userPaused = true; v.pause(); } }
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  b.addEventListener('click', toggle); v.addEventListener('click', toggle);
  v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  if (!reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (e.isIntersecting && !userPaused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else if (!e.isIntersecting && !v.paused) { v.pause(); }
    }); }, { threshold: 0.5 }).observe(v);
  }
  sync();
})();
