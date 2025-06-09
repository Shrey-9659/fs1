let timer = document.getElementById("timer")
let start = document.getElementById("start")
let stop = document.getElementById("stop")
let reset = document.getElementById("reset")
let isTimerRunning = false;
let counter = 1;
let startTimer;
start.addEventListener("click", () => {
    if(isTimerRunning == false){
        isTimerRunning = !isTimerRunning
        startTimer = setInterval(() => {
            timer.innerText = counter;
            counter++
        }, 1000);  
    }
})

stop.addEventListener("click", () => {
    clearInterval(startTimer)
    isTimerRunning = false
})

reset.addEventListener("click", () => {
    clearInterval(startTimer);
    timer.innerText = 0;
    counter = 1;
    isTimerRunning = false

})