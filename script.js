// These are DOM element refernces
(() => {
  const display = document.getElementById('display');
  const startButton = document.getElementById('startButton');
  const stopButton = document.getElementById('stopButton');
  const resetButtonTop = document.getElementById('resetButton');
  const resetButtonBottom = document.getElementById('resetButtonBottom');
  const toggle = document.getElementById('toggle');
  const lapButton = document.getElementById('lapButton');
  const lapsList = document.getElementById('laps');
  const themeToggle = document.getElementById('themeToggle');

  // These are the variables
  let intervalId = null;
  let totalMs = 0;

  // This is the function to format the time
  function formatFromMs(msTotal) {
    const totalSeconds = Math.floor(msTotal / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = msTotal % 1000;
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');
    const mmm = String(milliseconds).padStart(3, '0');
    return `${hh}:${mm}:${ss}.${mmm}`;
  }

  // This is the function to update the display
  function updateDisplay() {
    display.textContent = formatFromMs(totalMs);
  }

  // This is the function to start the stopwatch
  function start() {
    if (intervalId !== null) return;
    intervalId = setInterval(() => {
      totalMs += 10;
      updateDisplay();
    }, 10);
  }

  // This is the function to stop the stopwatch
  function stop() {
    if (intervalId === null) return;
    clearInterval(intervalId);
    intervalId = null;
  }

  // This is the function to reset the stopwatch
  function reset() {
    stop();
    totalMs = 0;
    updateDisplay();
    if (lapsList) lapsList.innerHTML = '';
  }

  // These are the event listeners for the buttons
  startButton.addEventListener('click', start);
  stopButton.addEventListener('click', stop);
  resetButtonTop.addEventListener('click', reset);
  resetButtonBottom.addEventListener('click', reset);
  lapButton.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = display.textContent;
    lapsList.appendChild(li);
    lapsList.scrollTop = lapsList.scrollHeight;
  });

  // This is the event listener for the toggle button
  toggle.addEventListener('click', () => {
    if (intervalId !== null) {
      stop();
    } else {
      start();
    }
  });

  /* This is the event listener for the keyboard for additional functionality */
  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      event.preventDefault();
      intervalId !== null ? stop() : start();
    } else if (event.key.toLowerCase() === 'r') {
      reset();
    }
  });

  // This is the function to update the display
  updateDisplay();

  if (themeToggle) {
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    if (stored === 'light') root.classList.add('light');
    themeToggle.textContent = 'Theme';
    themeToggle.addEventListener('click', () => {
      root.classList.toggle('light');
      const isLight = root.classList.contains('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }
})();


