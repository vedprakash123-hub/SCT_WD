let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;

const display = document.getElementById("timeDisplay");
const lapText = document.getElementById("noLaps");

function updateDisplay() {
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");
    let ms = String(milliseconds).padStart(2, "0");
    display.innerHTML = `${m}:${s}:${ms}`;
}

document.getElementById("startBtn").onclick = function () {
    if (!timer) {
        timer = setInterval(() => {
            milliseconds++;
            if (milliseconds == 100) {
                milliseconds = 0;
                seconds++;
            }
            if (seconds == 60) {
                seconds = 0;
                minutes++;
            }
            updateDisplay();
        }, 10);
    }
};

document.getElementById("stopBtn").onclick = function () {
    clearInterval(timer);
    timer = null;
};

document.getElementById("resetBtn").onclick = function () {
    clearInterval(timer);
    timer = null;
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    updateDisplay();
    lapText.innerHTML = "No laps recorded yet.";
};

document.getElementById("lapBtn").onclick = function () {
    const lap = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(milliseconds).padStart(2, "0")}`;
    if (lapText.innerHTML === "No laps recorded yet.") {
        lapText.innerHTML = "";
    }
    lapText.innerHTML += `<br>Lap: ${lap}`;
};