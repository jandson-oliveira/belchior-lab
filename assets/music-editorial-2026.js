/* Navegação da estante horizontal. A reprodução permanece exclusivamente no Spotify. */
(() => {
  "use strict";
  const track = document.getElementById("disc-track");
  if (!track) return;
  const choices = Array.from(track.querySelectorAll("[data-disc]"));
  const left = document.getElementById("shelf-prev");
  const right = document.getElementById("shelf-next");
  let current = 0;
  const select = index => {
    current = (index + choices.length) % choices.length;
    choices[current].click();
    choices[current].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "nearest", inline: "nearest" });
  };
  choices.forEach((choice, i) => choice.addEventListener("click", () => { current = i; }));
  if (left) left.addEventListener("click", () => select(current - 1));
  if (right) right.addEventListener("click", () => select(current + 1));
})();
