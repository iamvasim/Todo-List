// Get elements
const taskInput = document.getElementById('task-input');
const addButton = document.querySelector('.add-button');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
const emptyState = document.getElementById('emptyState');
const stats = document.getElementById('stats');
const totalTasksEl = document.getElementById('totalTasks');
const completedTasksEl = document.getElementById('completedTasks');
const pendingTasksEl = document.getElementById('pendingTasks');

let tasks = [];

// Load tasks from localStorage on page load
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = savedTasks;
  renderTasks();
};

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    emptyState.style.display = 'block';
    stats.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    stats.style.display = 'flex';
  }

  let completedCount = 0;

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <div class="task-actions">
        <button class="complete-btn"></button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Complete task
    li.querySelector('.complete-btn').addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    // Delete task
    li.querySelector('.delete-btn').addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);

    if (task.completed) completedCount++;
  });

  const total = tasks.length;
  const pending = total - completedCount;

  taskCounter.textContent = `${pending} task${pending !== 1 ? 's' : ''} remaining`;
  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completedCount;
  pendingTasksEl.textContent = pending;
}

// Add task
addButton.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text !== '') {
    tasks.push({ text, completed: false });
    taskInput.value = '';
    saveTasks();
    renderTasks();
  }
});

// Add task on Enter key
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addButton.click();
  }
});
