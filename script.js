let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;


const display =
    document.getElementById("display");

const statusText =
    document.getElementById("status");

const startBtn =
    document.getElementById("startBtn");

const pauseBtn =
    document.getElementById("pauseBtn");

const stopBtn =
    document.getElementById("stopBtn");

const resetBtn =
    document.getElementById("resetBtn");



/* ==============================
   FORMAT TIME
============================== */

function formatTime(time) {

    return time < 10
        ? "0" + time
        : time;

}



/* ==============================
   UPDATE DISPLAY
============================== */

function updateDisplay() {

    display.textContent =
        formatTime(hours) +
        ":" +
        formatTime(minutes) +
        ":" +
        formatTime(seconds);

}



/* ==============================
   UPDATE TIMER
============================== */

function updateTimer() {

    seconds++;


    if (seconds === 60) {

        seconds = 0;

        minutes++;

    }


    if (minutes === 60) {

        minutes = 0;

        hours++;

    }


    updateDisplay();

}



/* ==============================
   START
============================== */

startBtn.addEventListener(
    "click",
    function() {

        /* Prevent multiple timers */

        if (timer !== null) {

            return;

        }


        timer = setInterval(
            updateTimer,
            1000
        );


        statusText.textContent =
            "Stopwatch is running...";

    }
);



/* ==============================
   PAUSE
============================== */

pauseBtn.addEventListener(
    "click",
    function() {

        if (timer === null) {

            statusText.textContent =
                "Stopwatch is already paused.";

            return;

        }


        clearInterval(timer);

        timer = null;


        statusText.textContent =
            "Stopwatch paused ⏸";

    }
);



/* ==============================
   STOP
============================== */

stopBtn.addEventListener(
    "click",
    function() {

        clearInterval(timer);

        timer = null;


        statusText.textContent =
            "Stopwatch stopped.";

    }
);



/* ==============================
   RESET
============================== */

resetBtn.addEventListener(
    "click",
    function() {

        clearInterval(timer);

        timer = null;


        seconds = 0;

        minutes = 0;

        hours = 0;


        updateDisplay();


        statusText.textContent =
            "Ready to start";

    }
);