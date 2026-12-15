/*
  practice.js
  Practice letters: build the target letter with six dots.
*/
const LEVEL_SIZE = { beginner: 10, intermediate: 20, challenge: 26 };
const practicePad = createDotPad("practice-dots", "dot-buttons", "feedback");
let targetLetter = "a";

function setTarget(letter, readAloud) {
  targetLetter = letter;
  practicePad.reset();
  byId("practice-target").textContent = letter.toUpperCase();
  const isBeginner = byId("level").value === "beginner";
  byId("level-hint").textContent = isBeginner ? "Hint: " + spokenDots(LETTER_TO_DOTS[letter]) : "";
  if (readAloud) speak("Make the letter " + letter.toUpperCase() + ".");
}

function newTarget() {
  const choices = ALPHABET.slice(0, LEVEL_SIZE[byId("level").value]).filter((l) => l !== targetLetter);
  setTarget(choices[Math.floor(Math.random() * choices.length)], true);
}

function checkAnswer() {
  const chosen = practicePad.dots;
  if (chosen.length === 0) return announce(practicePad.feedback, "Choose one or more dots first.");

  const correct = Array.from(LETTER_TO_DOTS[targetLetter]);
  const missing = correct.filter((dot) => !chosen.includes(dot));
  const extra = chosen.filter((dot) => !correct.includes(dot));
  const isCorrect = missing.length === 0 && extra.length === 0;

  let message = targetLetter.toUpperCase() + " is " + spokenDots(correct) + ".";
  if (isCorrect) {
    message = "Correct! " + message;
  } else {
    message = "Not yet. " + message;
    if (missing.length) message += " Missing " + spokenDots(missing) + ".";
    if (extra.length) message += " Remove " + spokenDots(extra) + ".";
  }
  announce(practicePad.feedback, message);
  practicePad.feedback.classList.add(isCorrect ? "good" : "bad");
}

byId("check-answer").addEventListener("click", checkAnswer);
byId("clear-dots").addEventListener("click", practicePad.clear);
byId("new-question").addEventListener("click", newTarget);
byId("level").addEventListener("change", (event) => { event.target.blur(); newTarget(); });
byId("speech-rate").addEventListener("change", (event) => event.target.blur());
byId("repeat-instructions").addEventListener("click", () => speak(
  "Make the letter " + targetLetter.toUpperCase() + ". On the number pad, 7, 4, 1 are the left dots and 8, 5, 2 are the right dots. Enter checks. Backspace clears."));
setTarget("a", false);
