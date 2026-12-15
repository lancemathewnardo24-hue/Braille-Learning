/*
  learn.js
  Learn letters: pick a letter and see its dots.
*/
let learnIndex = 0;

function showLetter(readAloud) {
  const letter = ALPHABET[learnIndex];
  const name = letter.toUpperCase();
  const dots = Array.from(LETTER_TO_DOTS[letter]);

  byId("learn-letter").textContent = name;
  byId("learn-dots-text").textContent = "Dots " + dots.join(", ");
  byId("learn-description").textContent = name + " uses " + spokenDots(dots) + ".";
  drawCell(byId("learn-dots"), dots, "Letter " + name + ", " + spokenDots(dots));
  Array.from(byId("alphabet").children).forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === learnIndex));
  });
  if (readAloud) speak(name + ". " + spokenDots(dots) + ".");
}

function selectLetter(letter) {
  learnIndex = ALPHABET.indexOf(letter);
  showLetter(true);
}

// step is -1 (Previous) or 1 (Next). It wraps around from Z to A.
function moveLetter(step) {
  learnIndex = (learnIndex + step + ALPHABET.length) % ALPHABET.length;
  showLetter(true);
}

addAlphabet(byId("alphabet"), selectLetter);
byId("previous-letter").addEventListener("click", () => moveLetter(-1));
byId("next-letter").addEventListener("click", () => moveLetter(1));
showLetter(false);
