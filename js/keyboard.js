/*
  keyboard.js
  All physical keyboard input is handled here.
  Learn: A-Z. Practice: number pad. Build words: both.
*/
// event.code is the physical key, so this works with Num Lock on or off.
const KEY_TO_DOT = { Numpad7: "1", Numpad4: "2", Numpad1: "3", Numpad8: "4", Numpad5: "5", Numpad2: "6" };

function keyAction(event) {
  const panel = currentPanel();
  const key = event.key.toLowerCase();
  const dot = KEY_TO_DOT[event.code];
  const isLetter = ALPHABET.includes(key);
  // Enter on a focused button should press that button (keyboard users).
  const isEnter = event.key === "Enter" && (event.code === "NumpadEnter" || !event.target.closest("button"));

  if (panel === "learn-panel") {
    if (isLetter) return () => selectLetter(key);
  }
  if (panel === "practice-panel") {
    if (dot) return () => practicePad.toggle(dot);
    if (isEnter) return checkAnswer;
    if (event.key === "Backspace") return practicePad.clear;
  }
  if (panel === "word-panel") {
    const hasDots = wordPad.dots.length > 0;
    if (dot) return () => wordPad.toggle(dot);
    if (isLetter) return () => typeLetter(key);
    if (isEnter) return hasDots ? submitLetter : sayWord;
    if (event.key === "Backspace") return hasDots ? wordPad.clear : removeLetter;
  }
  return null;
}

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.target.closest("input, textarea, select")) return;
  if (event.key === "Backspace") event.preventDefault();

  const action = keyAction(event);
  if (!action) return;
  event.preventDefault();
  if (event.repeat) return; // holding a key counts once
  byId("key-status").textContent = "Key received: " + (KEY_TO_DOT[event.code] ? "number pad" : event.key.toUpperCase());
  action();
});

// After a mouse click, drop focus so Enter checks the answer.
document.addEventListener("click", (event) => {
  if (event.detail) event.target.closest("button:not([role=tab])")?.blur();
});

window.addEventListener("blur", () => byId("key-status").textContent = "Click this page to use your keyboard.");
window.addEventListener("focus", () => byId("key-status").textContent = "Ready for keyboard input.");
