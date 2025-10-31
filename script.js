const timeDisplay = document.getElementById('time-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps-list');

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
let laps = [];

function timeToString(time) 
{
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);
  
    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);
  
    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);
  
    let diffInMs = (diffInSec - ss) * 1000;
    let ms = Math.floor(diffInMs);
  
    let formattedHH = hh.toString().padStart(2, "0");
    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(3, "0");
  
    return `${formattedHH}:${formattedMM}:${formattedSS}.${formattedMS}`;
}

function print(txt) 
{
    timeDisplay.innerHTML = txt;
}

function start() 
{
    if (running) return;
    running = true;
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => 
    {
        elapsedTime = Date.now() - startTime;
        print(timeToString(elapsedTime));
    }, 10);

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
}

function pause() 
{
    if (!running) return;
    running = false;
    clearInterval(timerInterval);

    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

function reset() 
{
    running = false;
    clearInterval(timerInterval);
    print("00:00:00.000");
    elapsedTime = 0;
    laps = [];
    lapsList.innerHTML = '';

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    resetBtn.disabled = true;
    lapBtn.disabled = true;
}

function lap() 
{
    if (!running) return;
    laps.push(elapsedTime);
    updateLaps();
}

function updateLaps() 
{
    lapsList.innerHTML = '';
    laps.forEach((lapTime, index) => 
    {
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `<span>Lap ${index + 1}</span><span>${timeToString(lapTime)}</span>`;
        lapsList.appendChild(lapItem);
    });
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

// Initialize buttons states on page load
reset();