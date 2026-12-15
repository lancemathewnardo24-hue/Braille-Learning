/*
  build-words.js
  Build words has two activities:
  1. Word challenge: enter each letter of a given word using dots.
  2. Type a word: type letters and see their Braille cells.
*/
const WORDS = ["cat", "dog", "sun", "hat", "map", "bed", "pig", "cup"];
const wordPad = createDotPad("word-dots", "word-dot-buttons", "word-feedback");

// ---------- 1. Word challenge ----------
let challengeWord = "";
let position = 0;

function showProgress() {
  byId("word-progress").textContent = position + " of " + challengeWord.length + " letters";
}

function setChallenge(word, readAloud) {
  challengeWord = word;
  position = 0;
  wordPad.reset();
  byId("word-target").textContent = word.toUpperCase();
  showProgress();
  if (readAloud) speak("New word: " + word.split("").join(", "));
}

function submitLetter() {
  const say = (message) => announce(wordPad.feedback, message);
  if (position >= challengeWord.length) return say("Word complete. Choose a new word.");
  if (wordPad.dots.length === 0) return say("Choose dots for this letter first.");

  const expected = challengeWord[position];
  if (wordPad.dots.join("") !== LETTER_TO_DOTS[expected]) {
    return say("Try again. " + expected.toUpperCase() + " is " + spokenDots(LETTER_TO_DOTS[expected]) + ".");
  }
  position++;
  wordPad.reset();
  showProgress();
  if (position === challengeWord.length) return say("You spelled " + challengeWord.toUpperCase() + "!");
  say("Correct. Next letter: " + challengeWord[position].toUpperCase());
}

// ---------- 2. Type a word ----------
let typedWord = "";
let goalWord = "";

function drawTypedWord() {
  const container = byId("typed-cells");
  container.innerHTML = "";
  typedWord.split("").forEach((letter) => {
    const item = document.createElement("div");
    const cell = document.createElement("div");
    cell.className = "dot-cell small";
    cell.setAttribute("role", "img");
    drawCell(cell, Array.from(LETTER_TO_DOTS[letter]), letter.toUpperCase());
    item.append(cell, letter.toUpperCase());
    container.append(item);
  });

  let message = "Letters entered: " + typedWord.length;
  if (goalWord && typedWord === goalWord) message = "You built " + goalWord.toUpperCase() + "!";
  else if (goalWord && goalWord.startsWith(typedWord)) message = typedWord.length + " of " + goalWord.length + " letters of " + goalWord.toUpperCase();
  else if (goalWord) message = "Check your spelling of " + goalWord.toUpperCase() + ".";
  byId("typed-progress").textContent = message;
}

function typeLetter(letter) {
  if (typedWord.length >= 20) return;
  typedWord += letter;
  drawTypedWord();
  speak(typedWord === goalWord ? "You built " + goalWord : letter.toUpperCase());
}

function removeLetter() {
  typedWord = typedWord.slice(0, -1);
  drawTypedWord();
}

function sayWord() {
  speak(typedWord || "Type a word first.");
}

addAlphabet(byId("word-alphabet"), typeLetter);
byId("submit-word-letter").addEventListener("click", submitLetter);
byId("clear-word-dots").addEventListener("click", wordPad.clear);
byId("new-word").addEventListener("click", () => {
  const choices = WORDS.filter((word) => word !== challengeWord);
  setChallenge(choices[Math.floor(Math.random() * choices.length)], true);
});
byId("say-word").addEventListener("click", sayWord);
byId("remove-letter").addEventListener("click", removeLetter);
byId("clear-typed").addEventListener("click", () => {
  typedWord = "";
  goalWord = "";
  drawTypedWord();
});
document.querySelectorAll("[data-word]").forEach((button) => {
  button.addEventListener("click", () => {
    typedWord = "";
    goalWord = button.dataset.word;
    drawTypedWord();
    speak("Type the word " + goalWord);
  });
});
setChallenge(WORDS[0], false);
