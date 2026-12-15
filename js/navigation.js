/*
  navigation.js
  Shows one module at a time when a tab is clicked.
*/
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function currentPanel() {
  return tabs.find((tab) => tab.getAttribute("aria-selected") === "true").getAttribute("aria-controls");
}

function selectTab(selected) {
  tabs.forEach((tab) => {
    const isActive = tab === selected;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    byId(tab.getAttribute("aria-controls")).hidden = !isActive;
  });
}

tabs.forEach((tab) => tab.addEventListener("click", () => selectTab(tab)));

// Left and right arrow keys move between tabs.
document.querySelector('[role="tablist"]').addEventListener("keydown", (event) => {
  if (event.code.startsWith("Numpad")) return;
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  const next = tabs[(tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length];
  next.focus();
  selectTab(next);
});
