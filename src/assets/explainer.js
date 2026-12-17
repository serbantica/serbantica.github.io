// Turns the method explainer into a stepper. Without JS every step stays
// visible, so the page reads top to bottom.
(function () {
  const root = document.querySelector(".explainer");
  if (!root) return;
  root.classList.add("js");

  const tablist = root.querySelector('[role="tablist"]');
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const nav = root.querySelector(".explainer-nav");
  const prev = nav.querySelector('[data-step="prev"]');
  const next = nav.querySelector('[data-step="next"]');
  tablist.hidden = false;
  nav.hidden = false;

  let current = 0;
  function show(i, focus) {
    current = Math.max(0, Math.min(tabs.length - 1, i));
    tabs.forEach((tab, j) => {
      const on = j === current;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    prev.disabled = current === 0;
    next.disabled = current === tabs.length - 1;
    if (focus) tabs[current].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(i));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(current + 1, true);
      if (e.key === "ArrowLeft") show(current - 1, true);
      if (e.key === "Home") show(0, true);
      if (e.key === "End") show(tabs.length - 1, true);
    });
  });
  prev.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  show(0);

  // Select one chip in a group; mark what it points to.
  function selectable(group, onSelect) {
    const chips = [...group.querySelectorAll(".chip")];
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        const wasOn = chip.getAttribute("aria-pressed") === "true";
        chips.forEach((c) => {
          c.setAttribute("aria-pressed", "false");
          c.parentElement.classList.remove("selected");
        });
        if (!wasOn) {
          chip.setAttribute("aria-pressed", "true");
          chip.parentElement.classList.add("selected");
        }
        onSelect(wasOn ? null : chip);
      })
    );
  }

  const trace = root.querySelector(".trace");
  selectable(trace, (chip) => {
    const target = chip ? chip.dataset.tracesTo : null;
    trace.querySelectorAll("[data-intent]").forEach((el) =>
      el.classList.toggle("lit", !!target && el.dataset.intent === target)
    );
    trace.classList.toggle("orphan", !!chip && !target);
  });

  const drift = root.querySelector(".drift");
  selectable(drift, (chip) => {
    const levels = chip ? chip.dataset.levels.split(" ") : [];
    drift.querySelectorAll("[data-level]").forEach((el) =>
      el.classList.toggle("lit", levels.includes(el.dataset.level))
    );
  });
})();
