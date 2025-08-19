let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateTime() {
  elapsedTime = Date.now() - startTime;
  let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
  let minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);

  display.textContent =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`;
}

// ✅ Start Button
document.getElementById("start").addEventListener("click", () => {
  if (!timerInterval) {
    // Prevent multiple intervals
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 1000);
  }
});

// ✅ Pause Button
document.getElementById("pause").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

// ✅ Reset Button
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = 0;
  elapsedTime = 0;
  display.textContent = "00:00:00";
  laps.innerHTML = "";
});

// ✅ Lap Button
document.getElementById("lap").addEventListener("click", () => {
  if (elapsedTime > 0) {
    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
  }
});
