// Контрольная работа. Вариант 2. Web-сайт «Планирование задач»
// Главная страница: приветствие, сегодняшняя дата и сводка по задачам

// 1. Приветствие в зависимости от времени суток
const hour = new Date().getHours();
let greeting;

if (hour >= 5 && hour < 12) {
  greeting = 'Доброе утро!';
} else if (hour >= 12 && hour < 18) {
  greeting = 'Добрый день!';
} else if (hour >= 18 && hour < 23) {
  greeting = 'Добрый вечер!';
} else {
  greeting = 'Доброй ночи!';
}

document.getElementById('greeting').textContent = greeting;

// 2. Сегодняшняя дата, например «Сегодня пятница, 11 декабря 2026 г.»
const todayText = new Date().toLocaleDateString('ru-RU', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
});
document.getElementById('today').textContent = 'Сегодня ' + todayText;

// 3. Сводка: считаем задачи из списка
const tasks = loadTasks();
let todayCount = 0;
let overdueCount = 0;
let doneCount = 0;

for (const task of tasks) {
  if (task.done) {
    doneCount++;
  } else if (daysLeft(task.date) === 0) {
    todayCount++;
  } else if (daysLeft(task.date) < 0) {
    overdueCount++;
  }
}

document.getElementById('total').textContent = tasks.length;
document.getElementById('todayCount').textContent = todayCount;
document.getElementById('overdueCount').textContent = overdueCount;
document.getElementById('doneCount').textContent = doneCount;

// 4. Ближайшая невыполненная задача, срок которой ещё не прошёл
const nextTasks = tasks
  .filter(task => !task.done && daysLeft(task.date) >= 0)
  .sort((a, b) => a.date.localeCompare(b.date));

const nextText = document.getElementById('nextTask');

if (nextTasks.length > 0) {
  const next = nextTasks[0];
  let when = formatDate(next.date);
  if (daysLeft(next.date) === 0) {
    when = 'сегодня';
  } else if (daysLeft(next.date) === 1) {
    when = 'завтра';
  }
  nextText.textContent = `Ближайшая задача: «${next.title}», срок: ${when}.`;
} else {
  nextText.textContent = 'Невыполненных задач нет. Отличная работа!';
}
