/*
  navigation.js
  Shows one section at a time based on the page address (#home,
  #learn, #practice, #about). Links like href="#practice" just work.
*/

const SECTION_IDS = ["home", "learn", "practice", "about"];
const SECTION_TITLES = {
  home: "BrailleBridge",
  learn: "Learn Braille | BrailleBridge",
  practice: "Practice | BrailleBridge",
  about: "About | BrailleBridge"
};

let isFirstLoad = true;

function showSectionFromHash() {
  let id = window.location.hash.slice(1);
  if (!SECTION_IDS.includes(id)) {
    id = "home"; // unknown or empty address -> homepage
  }

  SECTION_IDS.forEach(function (sectionId) {
    document.getElementById(sectionId).hidden = sectionId !== id;
  });

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    if (link.getAttribute("href") === "#" + id) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.title = SECTION_TITLES[id];
  window.scrollTo(0, 0);

  // Move keyboard/screen-reader focus to the new section's heading.
  if (!isFirstLoad) {
    document.querySelector("#" + id + " h1, #" + id + " h2").focus();
  }
  isFirstLoad = false;
}

window.addEventListener("hashchange", showSectionFromHash);
showSectionFromHash();
