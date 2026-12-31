const $ = id => document.getElementById(id);
let lesson, step = 0;

$("list").innerHTML = L.map(x => `<li><a href="#${x.id}">${x.n}</a></li>`).join("");

function build() {
  // boxes and wires are drawn once per lesson, so CSS can animate the changes
  $("art").setAttribute("viewBox", `0 0 300 ${lesson.b.length * 80 - 28}`);
  $("art").setAttribute("aria-label", lesson.b.join(" to "));
  $("art").innerHTML = lesson.b.map((t, i) =>
    (i ? `<line x1="150" y1="${i * 80 - 28}" x2="150" y2="${i * 80}"/>` : "") +
    `<rect x="50" y="${i * 80}" width="200" height="52" rx="8"/><text x="150" y="${i * 80 + 31}">${t}</text>`
  ).join("") + `<text class="hero" x="24" y="38"></text>`;
}

function draw() {
  const [say, active, value, bits] = lesson.s[step];
  ["rect", "text"].forEach(tag =>
    $("art").querySelectorAll(tag).forEach((el, i) => el.classList.toggle("on", i === active)));
  const dot = $("art").querySelector(".hero");
  dot.style.opacity = active < 0 ? 0 : 1;
  dot.style.transform = `translateY(${Math.max(active, 0) * 80}px)`;
  $("val").textContent = value;
  $("say").textContent = say;
  $("bits").innerHTML = bits ? [...bits].map(v => `<b class="${v === "1" ? "on" : ""}">${v}</b>`).join("") : "";
  $("count").textContent = `Step ${step + 1} of ${lesson.s.length}`;
  $("back").disabled = step === 0;
  $("next").textContent = step < lesson.s.length - 1 ? "Next" : "Next lesson";
}

function route() {
  lesson = L.find(x => "#" + x.id === location.hash);
  step = 0;
  $("home").hidden = !!lesson;
  $("lesson").hidden = !lesson;
  if (!lesson) return;
  $("name").textContent = lesson.n;
  $("code").textContent = lesson.c;
  build();
  draw();
}

$("back").onclick = () => { step--; draw(); };
$("next").onclick = () => {
  if (step < lesson.s.length - 1) { step++; draw(); }
  else { const n = L[L.indexOf(lesson) + 1]; location.hash = n ? n.id : ""; }
};
window.onhashchange = route;
route();
