// Контрольная работа. Вариант 2. Web-сайт «Планирование задач»
// Страница «Таймер»: таймер концентрации по методу «Помидора»

const MODES = {
  work: { minutes: 25, message: 'Нажмите «Старт», чтобы начать работу.' },
  break: { minutes: 5, message: 'Нажмите «Старт», чтобы начать перерыв.' }
};

let mode = 'work';                          // текущий режим: work - работа, break - перерыв
let secondsLeft = MODES.work.minutes * 60;  // сколько секунд осталось
let timerId = null;                         // номер интервала; null - таймер остановлен
let cycles = 0;                             // сколько рабочих циклов завершено

// Элементы страницы
const timerBox = document.getElementById('timer');
const timeText = document.getElementById('time');
const progressBar = document.getElementById('timerBar');
const startButton = document.getElementById('start');
const resetButton = document.getElementById('reset');
const message = document.getElementById('message');
const cyclesText = document.getElementById('cycles');
const modeButtons = document.querySelectorAll('.mode');

// Вывод оставшегося времени в виде ММ:СС
function showTime() {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const text = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
  timeText.textContent = text;

  // пока таймер идёт, время видно и на вкладке браузера
  document.title = (timerId !== null ? text + ' - ' : '') + 'Таймер - Планировщик задач';

  // полоса показывает, какая часть времени прошла
  const total = MODES[mode].minutes * 60;
  progressBar.style.width = (100 - secondsLeft / total * 100) + '%';
}

// Выполняется каждую секунду, пока таймер идёт
function tick() {
  secondsLeft--;
  if (secondsLeft <= 0) {
    finish();
  } else {
    showTime();
  }
}

// Кнопка «Старт» / «Пауза»
function startPause() {
  if (timerId === null) {
    timerId = setInterval(tick, 1000);
    startButton.textContent = 'Пауза';
    message.textContent = mode === 'work' ? 'Идёт работа. Не отвлекайтесь!' : 'Перерыв: отдохните и разомнитесь.';
  } else {
    clearInterval(timerId);
    timerId = null;
    startButton.textContent = 'Продолжить';
    message.textContent = 'Пауза.';
  }
  showTime();
}

// Переключение режима: таймер останавливается и начинает отсчёт заново
function setMode(newMode) {
  clearInterval(timerId);
  timerId = null;
  mode = newMode;
  secondsLeft = MODES[mode].minutes * 60;

  startButton.textContent = 'Старт';
  message.textContent = MODES[mode].message;
  timerBox.classList.toggle('break', mode === 'break');
  modeButtons.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  showTime();
}

// Время вышло: после работы начинается перерыв, после перерыва - работа
function finish() {
  if (mode === 'work') {
    cycles++;
    cyclesText.textContent = cycles;
    setMode('break');
    message.textContent = 'Рабочий цикл завершён! Время сделать перерыв.';
  } else {
    setMode('work');
    message.textContent = 'Перерыв окончен. Можно продолжать работу.';
  }
}

// Обработчики кнопок
startButton.addEventListener('click', startPause);
resetButton.addEventListener('click', () => setMode(mode));
modeButtons.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

showTime();
