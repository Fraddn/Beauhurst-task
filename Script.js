(function () {
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".demo-card"));

  const btn = document.getElementById("mobileMenuBtn");
  const menu = document.getElementById("mobileMenu");

  const MOBILE_MAX = 767; 
  const COLLAPSED_COUNT = 2;

  if (btn && menu) {
    btn.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  }

  if (!buttons.length || !cards.length) return;

  const ACTIVE = ["bg-slate-900", "text-white", "font-medium"];
  const INACTIVE = ["border", "border-slate-300", "hover:bg-slate-50"];
  const BASE = ["filter-btn", "rounded-full", "px-4", "py-2", "text-sm"];

  function setActive(activeBtn) {
    buttons.forEach(btn => {
      const isActive = btn === activeBtn;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");

      btn.className = "";
      btn.classList.add(...BASE);

      if (isActive) {
        btn.classList.add(...ACTIVE);
      } else {
        btn.classList.add(...INACTIVE);
      }
    });
  }

  function applyFilter(filter) {
    cards.forEach(card => {
      const role = card.getAttribute("data-role") || "all";
      const show = filter === "all" || role === filter;
      card.classList.toggle("hidden", !show);
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      setActive(btn);
      applyFilter(filter);
    });
  });

  const defaultBtn = buttons.find(b => (b.getAttribute("data-filter") || "all") === "all") || buttons[0];
  setActive(defaultBtn);
  applyFilter("all");

  function isMobile() {
    return window.innerWidth <= MOBILE_MAX;
  }

  function applyMobileCardLimit() {
    const sections = Array.from(document.querySelectorAll("[data-demo-section]"));

    sections.forEach(section => {
      const cards = Array.from(section.querySelectorAll(".demo-card"));
      const btn = section.querySelector("[data-load-more]");

      if (!btn) return;

 
      if (!isMobile()) {
        cards.forEach(card => card.classList.remove("hidden"));
        btn.classList.remove("hidden");          
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Load more";          
        return;
      }

      cards.forEach((card, idx) => {
        card.classList.toggle("hidden", idx >= COLLAPSED_COUNT);
      });

      btn.classList.remove("hidden");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Load more";

      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";

        if (expanded) {
          // collapse back
          cards.forEach((card, idx) => card.classList.toggle("hidden", idx >= COLLAPSED_COUNT));
          btn.setAttribute("aria-expanded", "false");
          btn.textContent = "Load more";
        } else {
          // expand
          cards.forEach(card => card.classList.remove("hidden"));
          btn.setAttribute("aria-expanded", "true");
          btn.textContent = "Show less";
        }
      });
    });
  }

  window.addEventListener("load", applyMobileCardLimit);
  window.addEventListener("resize", applyMobileCardLimit);
})();
