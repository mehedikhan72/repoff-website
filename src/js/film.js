// The film on the front page: plays, muted, while it's on screen.
// Without this script the browser's own controls are there instead.
const film = document.getElementById("film"), clip = document.getElementById("clip");
const play = document.getElementById("play"), sound = document.getElementById("sound");
let wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
let onScreen = false;

function update() {
  film.classList.toggle("paused", !wanted);
  play.ariaLabel = wanted ? "Pause the video" : "Play the video";
  if (!wanted || !onScreen || document.hidden) return clip.pause();
  clip.play().catch((error) => {
    // Low Power Mode, for one, refuses to autoplay: leave it to the play button.
    if (error.name === "NotAllowedError") { wanted = false; update(); }
  });
}

function toggle() { wanted = !wanted; update(); }

clip.controls = false;
play.hidden = sound.hidden = false;
play.addEventListener("click", toggle);
clip.addEventListener("click", toggle);
sound.addEventListener("click", () => {
  clip.muted = !clip.muted;
  sound.setAttribute("aria-pressed", String(!clip.muted));
  if (!clip.muted && !wanted) toggle();
});
document.addEventListener("visibilitychange", update);
new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.4 }).observe(clip);
update();
