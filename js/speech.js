/*
  speech.js
  Text-to-speech. Every other file uses speak() or announce().
*/
function speak(message) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(message);
  voice.rate = Number(byId("speech-rate").value);
  window.speechSynthesis.speak(voice);
}

// Show a message on screen and read it aloud.
function announce(element, message) {
  element.textContent = message;
  element.className = "feedback";
  speak(message);
}
