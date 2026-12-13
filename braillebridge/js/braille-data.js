/*
  braille-data.js
  The Grade 1 English Braille alphabet (A-Z) and the translation logic.

  The six-dot cell is numbered like this:
      1 4
      2 5
      3 6
*/

// Letter -> list of dots. This is the "source of truth".
const LETTER_TO_DOTS = {
  a: [1],             b: [1, 2],          c: [1, 4],
  d: [1, 4, 5],       e: [1, 5],          f: [1, 2, 4],
  g: [1, 2, 4, 5],    h: [1, 2, 5],       i: [2, 4],
  j: [2, 4, 5],       k: [1, 3],          l: [1, 2, 3],
  m: [1, 3, 4],       n: [1, 3, 4, 5],    o: [1, 3, 5],
  p: [1, 2, 3, 4],    q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5],
  s: [2, 3, 4],       t: [2, 3, 4, 5],    u: [1, 3, 6],
  v: [1, 2, 3, 6],    w: [2, 4, 5, 6],    x: [1, 3, 4, 6],
  y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6]
};

// Turn any list of dots into one standard text key.
// Example: [2, 1, 1] -> "12". Removing duplicates and sorting means
// the order the user pressed the keys never changes the result.
function makeDotKey(dots) {
  const uniqueDots = Array.from(new Set(dots));
  uniqueDots.sort(function (a, b) { return a - b; });
  return uniqueDots.join("");
}

// Reverse lookup, built once from LETTER_TO_DOTS: "12" -> "b".
const DOT_KEY_TO_LETTER = {};
Object.keys(LETTER_TO_DOTS).forEach(function (letter) {
  DOT_KEY_TO_LETTER[makeDotKey(LETTER_TO_DOTS[letter])] = letter;
});

// Translate a list of dots. Returns:
//   { status: "empty" }                  - nothing entered yet
//   { status: "match", letter: "B" }     - a valid letter
//   { status: "nomatch" }                - dots that are not a letter
function translateDots(dots) {
  if (dots.length === 0) {
    return { status: "empty" };
  }
  const letter = DOT_KEY_TO_LETTER[makeDotKey(dots)];
  if (letter === undefined) {
    return { status: "nomatch" };
  }
  return { status: "match", letter: letter.toUpperCase() };
}
