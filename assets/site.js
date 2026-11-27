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
