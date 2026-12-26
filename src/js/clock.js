// The clock on the front page: rings until it has done its push-ups.
const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const GOAL = 5, REP_MS = 620;
const FOOT = [17, 70], HAND = [57.4, 71.2], SHOULDER = [55, 54.7], HEAD = [70.7, 41];
const ARM = Math.hypot(HAND[0] - SHOULDER[0], HAND[1] - SHOULDER[1]) / 2;
let done = 0, moving = false;

// dip: 0 is up, 1 is down. The body turns about the foot and the elbow bends.
function pose(dip) {
  const turn = dip * 0.26, dx = SHOULDER[0] - FOOT[0], dy = SHOULDER[1] - FOOT[1];
  const s = [FOOT[0] + dx * Math.cos(turn) - dy * Math.sin(turn), FOOT[1] + dx * Math.sin(turn) + dy * Math.cos(turn)];
  const vx = HAND[0] - s[0], vy = HAND[1] - s[1], d = Math.min(Math.hypot(vx, vy), ARM * 2);
  const out = Math.sqrt(Math.max(0, ARM * ARM - (d * d) / 4));
  const elbow = [(s[0] + HAND[0]) / 2 - (vy / d) * out, (s[1] + HAND[1]) / 2 + (vx / d) * out];
  $("body").setAttribute("points", `${FOOT} ${s}`);
  $("arm").setAttribute("points", `${s} ${elbow} ${HAND}`);
  $("head").setAttribute("transform", `translate(${HEAD[0] + s[0] - SHOULDER[0]} ${HEAD[1] + s[1] - SHOULDER[1]})`);
}

function show() {
  const left = GOAL - done;
  $("clock").classList.toggle("ringing", left > 0);
  $("left").textContent = left === 0 ? "Alarm off. Good morning."
    : `${done === 0 ? "It’s ringing. " : ""}${left}\u00a0push-up${left === 1 ? "" : "s"} to go.`;
  $("rep").textContent = left === 0 ? "Ring it again" : "Do a push-up";
}

function rep() {
  if (moving) return;
  if (done === GOAL) { done = 0; return show(); }
  if (still) { done += 1; return show(); }
  moving = true;
  const start = performance.now();
  requestAnimationFrame(function step(now) {
    const k = Math.min(1, Math.max(0, now - start) / REP_MS);
    pose((1 - Math.cos(2 * Math.PI * k)) / 2);
    if (k < 1) return requestAnimationFrame(step);
    moving = false;
    done += 1;
    show();
  });
}

$("try").hidden = false;
$("rep").addEventListener("click", rep);
show();

// The exercise clips further down (only there once site.footage is on).
for (const button of document.querySelectorAll("[data-ex]")) {
  button.addEventListener("click", () => {
    const clip = $("clip"), ex = button.dataset.ex;
    clip.poster = `/video/${ex}.webp`;
    clip.src = `/video/${ex}.mp4`;
    clip.ariaLabel = `Someone doing ${ex === "squat" ? "squats" : "push-ups"} in front of a phone running RepOff`;
    for (const b of document.querySelectorAll("[data-ex]")) b.setAttribute("aria-pressed", String(b === button));
  });
}
if (still && $("clip")) { $("clip").pause(); $("clip").controls = true; }
