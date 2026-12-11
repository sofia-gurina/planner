// Контрольная работа. Вариант 2. Web-сайт «Планирование задач»
// Страница «Мои задачи»: добавление, выполнение, удаление и фильтрация задач

let tasks = loadTasks();   // список задач
let filter = 'all';        // фильтр: all - все, active - активные, done - выполненные

// Элементы страницы
const form = document.getElementById('taskForm');
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const priorityInput = document.getElementById('priority');
const categoryInput = document.getElementById('category');
const errorText = document.getElementById('formError');
const list = document.getElementById('taskList');
const emptyText = document.getElementById('emptyText');
const categoryFilter = document.getElementById('categoryFilter');
const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const clearButton = document.getElementById('clearDone');

const PRIORITY_NAMES = { high: 'высокий', medium: 'средний', low: 'низкий' };
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

// По умолчанию срок новой задачи - сегодня
dateInput.value = dateString(0);

// ---------- Добавление задачи ----------
form.addEventListener('submit', function (event) {
  event.preventDefault();   // страница не перезагружается

  const title = titleInput.value.trim();

  // проверка: название не должно быть пустым
  if (title === '') {
    errorText.hidden = false;
    titleInput.classList.add('invalid');
    titleInput.focus();
    return;
  }

  errorText.hidden = true;
  titleInput.classList.remove('invalid');

  tasks.push({
    id: Date.now(),                          // уникальный номер задачи
    title: title,
    date: dateInput.value || dateString(0),
    priority: priorityInput.value,
    category: categoryInput.value,
    done: false
  });

  saveTasks(tasks);
  titleInput.value = '';
  render();
});

// Как только пользователь начинает вводить название, сообщение об ошибке убирается
titleInput.addEventListener('input', function () {
  errorText.hidden = true;
  titleInput.classList.remove('invalid');
});

// ---------- Отметка выполнения и удаление ----------
// Один обработчик на весь список: смотрим, по какому элементу щёлкнули
list.addEventListener('click', function (event) {
  const item = event.target.closest('li');
  if (!item) {
    return;
  }
  const id = Number(item.dataset.id);

  if (event.target.type === 'checkbox') {
    const task = tasks.find(t => t.id === id);
    task.done = event.target.checked;
  } else if (event.target.classList.contains('delete')) {
    if (!confirm('Удалить задачу?')) {
      return;
    }
    tasks = tasks.filter(t => t.id !== id);
  } else {
    return;
  }

  saveTasks(tasks);
  render();
});

// ---------- Фильтры ----------
document.querySelectorAll('.filter').forEach(function (button) {
  button.addEventListener('click', function () {
    filter = button.dataset.filter;
    // подсвечиваем нажатую кнопку
    document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
    render();
  });
});

categoryFilter.addEventListener('change', render);

// ---------- Удаление всех выполненных задач ----------
clearButton.addEventListener('click', function () {
  tasks = tasks.filter(t => !t.done);
  saveTasks(tasks);
  render();
});

// ---------- Создание элемента списка для одной задачи ----------
function createItem(task) {
  const li = document.createElement('li');
  li.className = 'task ' + task.priority;
  li.dataset.id = task.id;

  const days = daysLeft(task.date);
  let dateText = 'Срок: ' + formatDate(task.date);

  if (task.done) {
    li.classList.add('done');
  } else if (days < 0) {
    li.classList.add('overdue');
    dateText = 'Просрочено: ' + formatDate(task.date);
  }
  if (days === 0) {
    dateText = 'Срок: сегодня';
  } else if (days === 1) {
    dateText = 'Срок: завтра';
  }

  li.innerHTML = `
    <input type="checkbox" title="Отметить выполнение" ${task.done ? 'checked' : ''}>
    <div class="task-body">
      <div class="task-title"></div>
      <div class="task-meta">
        <span class="badge">${task.category}</span>
        <span class="badge prio">Приоритет: ${PRIORITY_NAMES[task.priority]}</span>
        <span class="task-date">${dateText}</span>
      </div>
    </div>
    <button class="delete" title="Удалить задачу">&times;</button>`;

  // название вставляем как обычный текст, чтобы теги в нём не выполнялись
  li.querySelector('.task-title').textContent = task.title;
  return li;
}

// ---------- Вывод списка на страницу ----------
function render() {
  // сортировка: сначала невыполненные, затем по сроку, затем по приоритету
  const sorted = [...tasks].sort(function (a, b) {
    if (a.done !== b.done) {
      return a.done ? 1 : -1;
    }
    if (a.date !== b.date) {
      return a.date.localeCompare(b.date);
    }
    return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
  });

  // оставляем задачи, которые подходят под фильтры
  const visible = sorted.filter(function (task) {
    if (filter === 'active' && task.done) return false;
    if (filter === 'done' && !task.done) return false;
    if (categoryFilter.value !== 'all' && task.category !== categoryFilter.value) return false;
    return true;
  });

  list.innerHTML = '';
  for (const task of visible) {
    list.appendChild(createItem(task));
  }
  emptyText.hidden = visible.length > 0;

  // прогресс выполнения
  const doneCount = tasks.filter(t => t.done).length;
  const percent = tasks.length > 0 ? Math.round(doneCount / tasks.length * 100) : 0;
  progressText.textContent = `Выполнено ${doneCount} из ${tasks.length} (${percent}%)`;
  progressBar.style.width = percent + '%';
  clearButton.disabled = doneCount === 0;
}

render();
