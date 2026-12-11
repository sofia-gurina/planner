// Контрольная работа. Вариант 2. Web-сайт «Планирование задач»
// Общие функции: хранение задач в браузере и работа с датами

// Ключ, под которым список задач хранится в localStorage
const STORAGE_KEY = 'planner-tasks';

// Дата в формате ГГГГ-ММ-ДД; shift - сколько дней прибавить к сегодняшней
function dateString(shift) {
  const d = new Date();
  d.setDate(d.getDate() + shift);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

// Примеры задач, которые показываются при первом открытии сайта
function demoTasks() {
  return [
    { id: 1, title: 'Сдать контрольную работу', date: dateString(0), priority: 'high', category: 'Учёба', done: false },
    { id: 2, title: 'Подготовиться к зачёту', date: dateString(3), priority: 'high', category: 'Учёба', done: false },
    { id: 3, title: 'Оплатить интернет', date: dateString(-1), priority: 'medium', category: 'Дом', done: false },
    { id: 4, title: 'Купить продукты на неделю', date: dateString(1), priority: 'low', category: 'Дом', done: false },
    { id: 5, title: 'Прочитать главу учебника по JavaScript', date: dateString(-2), priority: 'medium', category: 'Учёба', done: true }
  ];
}

// Загрузка задач из localStorage
function loadTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data === null) {
      // сайт открыт впервые: сохраняем и показываем примеры
      const tasks = demoTasks();
      saveTasks(tasks);
      return tasks;
    }
    return JSON.parse(data);
  } catch (error) {
    // хранилище недоступно: работаем с примерами без сохранения
    return demoTasks();
  }
}

// Сохранение задач в localStorage
function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // хранилище недоступно: изменения сохранятся только до закрытия страницы
  }
}

// Сколько дней осталось до даты: 0 - сегодня, отрицательное число - срок прошёл
function daysLeft(date) {
  const today = new Date(dateString(0) + 'T00:00');
  const target = new Date(date + 'T00:00');
  return Math.round((target - today) / 86400000);
}

// Дата словами, например «14 декабря»
function formatDate(date) {
  const d = new Date(date + 'T00:00');
  const options = { day: 'numeric', month: 'long' };
  if (d.getFullYear() !== new Date().getFullYear()) {
    options.year = 'numeric';
  }
  return d.toLocaleDateString('ru-RU', options);
}
