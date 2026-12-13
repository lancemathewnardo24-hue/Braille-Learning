/*
  braille-input.js
  Handles the Practice section: reads keys, shows the dots,
  and shows the translated letter.
  Needs braille-data.js to be loaded first.
*/

// Numpad layout -> dot number. We also accept the number row (Digit...)
// so people on laptops without a numpad can still practice.
const KEY_TO_DOT = {
  Numpad7: 1, Numpad4: 2, Numpad1: 3, Numpad8: 4, Numpad5: 5, Numpad2: 6,
  Digit7: 1,  Digit4: 2,  Digit1: 3,  Digit8: 4,  Digit5: 5,  Digit2: 6
};

// Dots in the order the user entered them (no duplicates).
// Backspace uses this order to remove the most recent dot.
let enteredDots = [];

// Page elements
const dotButtons = document.querySelectorAll(".cell-dot");
const letterOutput = document.getElementById("letter-output");
const messageOutput = document.getElementById("message-output");
const dotsOutput = document.getElementById("dots-output");
const clearButton = document.getElementById("clear-button");
const backspaceButton = document.getElementById("backspace-button");
const practiceSection = document.getElementById("practice");

// Add a dot. Dots that are already entered are ignored.
function addDot(dotNumber) {
  if (enteredDots.includes(dotNumber)) {
    return;
  }
  enteredDots.push(dotNumber);
  updateDisplay();
}

// Remove only the most recently entered dot.
function removeLastDot() {
  enteredDots.pop();
  updateDisplay();
}

// Remove every dot.
function clearDots() {
  enteredDots = [];
  updateDisplay();
}

// Redraw the cell, the dot list, and the translated letter.
function updateDisplay() {
  dotButtons.forEach(function (button) {
    const isActive = enteredDots.includes(Number(button.dataset.dot));
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  const result = translateDots(enteredDots);

  if (result.status === "match") {
    letterOutput.textContent = result.letter;
    messageOutput.textContent = "Dots match the letter " + result.letter + ".";
  } else if (result.status === "nomatch") {
    letterOutput.textContent = "?";
    messageOutput.textContent = "No matching letter found.";
  } else {
    letterOutput.textContent = "\u2013";
    messageOutput.textContent = "Press a key to add your first dot.";
  }

  dotsOutput.textContent = enteredDots.length === 0
    ? "None yet"
    : enteredDots.join(", ");

  // Nothing to undo or clear when empty.
  clearButton.disabled = enteredDots.length === 0;
  backspaceButton.disabled = enteredDots.length === 0;
}

// Keyboard input (only while the Practice section is showing)
document.addEventListener("keydown", function (event) {
  if (practiceSection.hidden) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const dotNumber = KEY_TO_DOT[event.code];
  if (dotNumber === undefined) return;

  event.preventDefault();
  if (!event.repeat) {
    addDot(dotNumber);
  }
});

// Clicking a dot in the cell also adds it (helpful without a numpad).
dotButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    addDot(Number(button.dataset.dot));
  });
});

clearButton.addEventListener("click", clearDots);
backspaceButton.addEventListener("click", removeLastDot);

updateDisplay();
