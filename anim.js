let run = 0;

async function memoryDemo() {
  const me = ++run;                       // stops any older animation
  const box = document.getElementById("demo");
  box.innerHTML = "";
  if (location.hash !== "#memory") return;

  const cells = [0, 1, 2, 3].map(i => `
    <rect x="200" y="${10 + i * 42}" width="90" height="34" rx="6"/>
    <text id="cell${i}" x="245" y="${32 + i * 42}">empty</text>`).join("");

  box.innerHTML = `<p id="action"></p>
    <svg viewBox="0 0 300 180">
      <rect x="10" y="60" width="70" height="60" rx="8"/>
      <text x="45" y="95">CPU</text>
      ${cells}
      <g id="packet">
        <circle r="15"/>
        <text id="data" y="5" style="fill:var(--bg)"></text>
      </g>
    </svg>`;

  const $id = id => document.getElementById(id);
  const move = (from, to) => $id("packet").animate(
    [{ transform: `translate(${from[0]}px, ${from[1]}px)` },
     { transform: `translate(${to[0]}px, ${to[1]}px)` }],
    { duration: 1200, fill: "forwards", easing: "ease-in-out" }
  ).finished;

  const cpu = [95, 90];
  const values = [25, 31, 47, 62];

  while (me === run) {
    for (let i = 0; i < 4 && me === run; i++) {   // write
      $id("action").textContent = `Writing ${values[i]} into cell ${i}`;
      $id("data").textContent = values[i];
      await move(cpu, [185, 27 + i * 42]);
      $id("cell" + i).textContent = values[i];
    }
    for (let i = 0; i < 4 && me === run; i++) {   // read
      $id("action").textContent = `Reading cell ${i}`;
      $id("data").textContent = values[i];
      await move([185, 27 + i * 42], cpu);
    }
  }
}

window.addEventListener("hashchange", memoryDemo);
memoryDemo();
let uartRun = 0;

async function uartDemo() {
  const me = ++uartRun;
  if (location.hash !== "#uart") return;
  const box = document.getElementById("demo");

  box.innerHTML = `<p id="msg"></p>
    <svg viewBox="0 0 300 100">
      <rect x="5" y="30" width="70" height="40" rx="8"/>
      <text x="40" y="55">Arduino</text>
      <line x1="75" y1="50" x2="225" y2="50"/>
      <rect x="225" y="30" width="70" height="40" rx="8"/>
      <text x="260" y="55">PC</text>
      <g id="bit">
        <circle r="13"/>
        <text id="num" y="5" style="fill:var(--bg)"></text>
      </g>
    </svg>
    <p id="got"></p>`;

  const $id = id => box.querySelector("#" + id);
  // start bit, then 'A' (01000001) lowest bit first, then stop bit
  const frame = [0, 1, 0, 0, 0, 0, 0, 1, 0, 1];

  while (me === uartRun) {
    let received = "";
    $id("got").textContent = "PC received: waiting...";

    for (let i = 0; i < 10 && me === uartRun; i++) {
      const name = i === 0 ? "start bit" : i === 9 ? "stop bit" : "data bit " + (i - 1);
      $id("msg").textContent = "Sending " + name;
      $id("num").textContent = frame[i];
      await $id("bit").animate(
        [{ transform: "translate(90px, 50px)" },
         { transform: "translate(210px, 50px)" }],
        { duration: 900, fill: "forwards" }
      ).finished;

      if (i > 0 && i < 9) {
        received = frame[i] + received;
        $id("got").textContent = "PC received: " + received;
      }
    }

    $id("got").textContent = "01000001 = 65 = letter A ✅";
    await new Promise(done => setTimeout(done, 2000));
  }
}

window.addEventListener("hashchange", uartDemo);
uartDemo();