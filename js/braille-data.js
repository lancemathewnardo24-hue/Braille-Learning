/*
  braille-data.js
  The Grade 1 English Braille alphabet (A-Z) and small helpers.
  The six-dot cell is numbered:  1 4
                                 2 5
                                 3 6
*/
const LETTER_TO_DOTS = {
  a: "1", b: "12", c: "14", d: "145", e: "15", f: "124", g: "1245", h: "125", i: "24",
  j: "245", k: "13", l: "123", m: "134", n: "1345", o: "135", p: "1234", q: "12345",
  r: "1235", s: "234", t: "2345", u: "136", v: "1236", w: "2456", x: "1346", y: "13456", z: "1356"
};
const ALPHABET = Object.keys(LETTER_TO_DOTS);
const NUMBER_WORDS = ["one", "two", "three", "four", "five", "six"];

// ["1","3","4"] -> "dots one, three, and four"
function spokenDots(dots) {
  const names = Array.from(dots, (dot) => NUMBER_WORDS[dot - 1]);
  const list = new Intl.ListFormat("en").format(names);
  return (names.length === 1 ? "dot " : "dots ") + list;
}

function byId(id) {
  return document.getElementById(id);
}
