let timer;
let running = false;
let hours = 0, minutes = 0, seconds = 0;
let display = document.getElementById("display");
let startStopBtn = document.getElementById("startStop");
let resetBtn = document.getElementById("reset");
let lapBtn = document.getElementById("lap");
let laps = document.getElementById("laps");

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.innerText = `${h}:${m}:${s}`;
}

function startStop() {
  if (!running) {
    running = true;
    startStopBtn.innerText = "Pause";
    timer = setInterval(() => {
      seconds++;
      if (seconds == 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes == 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);
  } else {
    running = false;
    startStopBtn.innerText = "Start";
    clearInterval(timer);
  }
}

function reset() {
  running = false;
  clearInterval(timer);
  hours = minutes = seconds = 0;
  updateDisplay();
  startStopBtn.innerText = "Start";
  laps.innerHTML = "";
}

function lap() {
  if (running) {
    let li = document.createElement("li");
    li.innerText = display.innerText;
    laps.appendChild(li);
  }
}

startStopBtn.addEventListener("click", startStop);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);

updateDisplay();
