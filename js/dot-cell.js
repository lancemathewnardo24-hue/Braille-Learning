/*
  dot-cell.js
  Draws Braille cells and A-Z buttons. createDotPad() makes the
  six-button pad used by both Practice and Build words.
*/
const DOT_POSITIONS = ["top left", "middle left", "bottom left", "top right", "middle right", "bottom right"];

function drawCell(container, activeDots, label) {
  container.setAttribute("aria-label", label);
  container.innerHTML = "";
  for (let dot = 1; dot <= 6; dot++) {
    const span = document.createElement("span");
    span.className = "braille-dot";
    span.classList.toggle("active", activeDots.includes(String(dot)));
    span.textContent = dot;
    container.append(span);
  }
}

function addAlphabet(container, onPick) {
  ALPHABET.forEach((letter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "secondary";
    button.textContent = letter.toUpperCase();
    button.addEventListener("click", () => onPick(letter));
    container.append(button);
  });
}

function createDotPad(cellId, buttonsId, feedbackId) {
  const pad = { dots: [], feedback: byId(feedbackId) };
  const cell = byId(cellId);
  const buttons = byId(buttonsId);

  pad.draw = function () {
    drawCell(cell, pad.dots, "Selected dots: " + (pad.dots.join(", ") || "none"));
    Array.from(buttons.children).forEach((button) => {
      button.setAttribute("aria-pressed", String(pad.dots.includes(button.dataset.dot)));
    });
  };

  // Turn one dot on or off.
  pad.toggle = function (dot) {
    const wasOn = pad.dots.includes(dot);
    pad.dots = wasOn ? pad.dots.filter((d) => d !== dot) : pad.dots.concat(dot).sort();
    pad.draw();
    pad.feedback.textContent = "Dots selected: " + (pad.dots.join(", ") || "none");
    pad.feedback.className = "feedback";
    speak("Dot " + dot + ", " + DOT_POSITIONS[dot - 1] + (wasOn ? ", off." : ", on."));
  };

  // Turn every dot off (no message).
  pad.reset = function () {
    pad.dots = [];
    pad.draw();
    pad.feedback.textContent = "";
    pad.feedback.className = "feedback";
  };

  pad.clear = function () {
    pad.reset();
    announce(pad.feedback, "Dots cleared.");
  };

  for (let dot = 1; dot <= 6; dot++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dot-button";
    button.textContent = "Dot " + dot;
    button.dataset.dot = String(dot);
    button.addEventListener("click", () => pad.toggle(button.dataset.dot));
    buttons.append(button);
  }
  return pad;
}
