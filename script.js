// DOM Element Caching - Different variable names
const displayContainer = document.getElementById('timerDisplay');
const hoursEl = displayContainer.querySelector('.hours');
const minutesEl = displayContainer.querySelector('.minutes');
const secondsEl = displayContainer.querySelector('.seconds');
const millisecondsEl = displayContainer.querySelector('.milliseconds');

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetClearBtn = document.getElementById('resetClearBtn');
const lapMarkBtn = document.getElementById('lapMarkBtn');
const lapListContainer = document.getElementById('lapListContainer');
const showSplitsCheckbox = document.getElementById('showSplits'); // New Feature
const themeToggle = document.getElementById('themeToggle');

// State Variables - Different names and structure
let timerInterval = null;
let totalTimeMs = 0;
let isRunning = false;
let lapTimes = [];
let lastLapTime = 0; // Helper for split calculation

// Helper function to format numbers
const format = (num, length = 2) => String(num).padStart(length, '0');

// --- Core Logic ---

// Function to convert milliseconds to H:M:S.MS parts
function getTimeComponents(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10); // Centiseconds
    
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const hours = Math.floor(totalMinutes / 60);
    
    return { hours, minutes, seconds, milliseconds };
}

function updateTimeDisplay() {
    const { hours, minutes, seconds, milliseconds } = getTimeComponents(totalTimeMs);

    hoursEl.textContent = format(hours);
    minutesEl.textContent = format(minutes);
    secondsEl.textContent = format(seconds);
    millisecondsEl.textContent = format(milliseconds);
}

function tick() {
    totalTimeMs += 10; // Increment by 10ms for centisecond precision
    updateTimeDisplay();
}

// --- Button Actions ---

function startTimer() {
    if (isRunning) return;
    timerInterval = setInterval(tick, 10);
    isRunning = true;
    updateButtonStates();
}

function stopTimer() {
    if (!isRunning) return;
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
    updateButtonStates();
}

function recordLap() {
    if (!isRunning) return;

    const currentTotal = totalTimeMs;
    const splitTime = currentTotal - lastLapTime;
    
    const lap = {
        number: lapTimes.length + 1,
        total: currentTotal,
        split: splitTime
    };

    lapTimes.push(lap);
    lastLapTime = currentTotal;
    renderLaps();
}

function resetOrClear() {
    // Always perform a full reset: stop timer, zero time, clear laps
    clearInterval(timerInterval);
    timerInterval = null;
    totalTimeMs = 0;
    isRunning = false;
    lapTimes = [];
    lastLapTime = 0;

    updateTimeDisplay();
    renderLaps();
    updateButtonStates();
}

// --- UI Management ---

function updateButtonStates() {
    const timeIsZero = totalTimeMs === 0;

    lapMarkBtn.disabled = !isRunning;
    // Start/Stop buttons
    startBtn.disabled = isRunning;
    stopBtn.disabled = !isRunning;

    // Reset should always be a Reset (stop + zero + clear laps)
    resetClearBtn.textContent = 'Reset';
    resetClearBtn.disabled = timeIsZero;
}

// Helper to format ms into H:M:S.MS string
function formatTotalTime(ms) {
    const { hours, minutes, seconds, milliseconds } = getTimeComponents(ms);
    let timeStr = `${format(minutes)}:${format(seconds)}.${format(milliseconds)}`;
    if (hours > 0) {
        timeStr = `${format(hours)}:${timeStr}`;
    }
    return timeStr;
}

function renderLaps() {
    const showSplits = showSplitsCheckbox.checked;
    lapListContainer.innerHTML = '';
    
    // Reverse the array for newest-first display
    for (let i = lapTimes.length - 1; i >= 0; i--) {
        const lap = lapTimes[i];
        const lapItem = document.createElement('li');
        lapItem.classList.add('lap-item');

        let displayTime = `<span class="lap-time">${formatTotalTime(lap.total)}</span>`;
        if (showSplits) {
            // Display split time as the primary time, and total as secondary/split
            displayTime = `<span class="lap-time">${formatTotalTime(lap.split)}</span>
                           <span class="lap-split">(${formatTotalTime(lap.total)})</span>`;
        }

        lapItem.innerHTML = `
            <span class="lap-number">Lap ${format(lap.number)}</span>
            ${displayTime}
        `;
        
        lapListContainer.appendChild(lapItem);
    }
}


// --- Initialization and Event Listeners ---

// New Feature: Auto-update lap display when checkbox is toggled
showSplitsCheckbox.addEventListener('change', renderLaps);

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetClearBtn.addEventListener('click', resetOrClear);
lapMarkBtn.addEventListener('click', recordLap);

// --- Theme handling ---
function applyTheme(dark) {
    if (dark) document.body.classList.add('dark-theme');
    else document.body.classList.remove('dark-theme');
    themeToggle.checked = !!dark;
}

function saveTheme(dark) {
    try { localStorage.setItem('stopwatch-theme', dark ? 'dark' : 'light'); } catch (e) {}
}

themeToggle.addEventListener('change', () => {
    const dark = themeToggle.checked;
    applyTheme(dark);
    saveTheme(dark);
});

// Initialize theme from localStorage
try {
    const stored = localStorage.getItem('stopwatch-theme');
    applyTheme(stored === 'dark');
} catch (e) {
    applyTheme(false);
}

// Initialize UI
updateTimeDisplay();
updateButtonStates();
renderLaps(); // Ensure lap list is empty on load