const clockStopBtn = document.getElementById("clock-stop-btn");
const clockPauseBtn = document.getElementById("clock-pause-btn");
const clockStartBtn = document.getElementById("clock-start-btn");
const secondHand = document.querySelector(".second-hand");
const minuteHand = document.querySelector(".minute-hand");

if (localStorage.getItem("seconds") == null) {
    localStorage.setItem("seconds", 0);
}
let seconds = Number(localStorage.getItem("seconds"));
let minutes = Number(localStorage.getItem("minutes"));
secondHand.style.transform = "translateY(-50%) rotate(" + seconds + "deg)"
minuteHand.style.transform = "translateY(-50%) rotate(" + minutes + "deg)"
let id = undefined;
const timerId = () => {
    id = setInterval(() => {
        seconds += 6
        localStorage.setItem("seconds", seconds);
        secondHand.style.transform = "translateY(-50%) rotate(" + seconds + "deg)"
        if (seconds >= 360) {
            if (localStorage.getItem("minutes") == null) { localStorage.setItem("minutes", 0); }
            let minutes = Number(localStorage.getItem("minutes")) + 1;
            console.log(minutes);
            localStorage.setItem("minutes", minutes);
            minuteHand.style.transform = "translateY(-50%) rotate(" + minutes + "deg)"
            seconds = 0
            localStorage.setItem("seconds", seconds);
        }
    }, 1000)
}

clockStartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    timerId()
});

clockPauseBtn.addEventListener("click", (e) => {
    e.preventDefault();
    clearInterval(id);
});

clockStopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    clearInterval(id);
    seconds = 0
    minutes = 0
    localStorage.setItem("seconds", seconds);
    secondHand.style.transform = "translateY(-50%) rotate(" + seconds + "deg)"
    localStorage.setItem("minutes", minutes);
    secondHand.style.transform = "translateY(-50%) rotate(" + minutes + "deg)"
})