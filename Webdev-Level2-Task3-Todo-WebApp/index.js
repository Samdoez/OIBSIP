const get = document.getElementById.bind(document);
const form = get('submitTask');
const taskError = get('taskError');
const noTask = get('noTask');
const noCTask = get('noCTask');
const pendingList = get('pendingList');
const completedList = get('completedList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

//render system before displayig task in their respective divs
renderTasks();

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const taskTitle = get('taskName').value.trim();
  const taskType = get('taskType').value.trim();

  if (taskTitle === '') {
    taskError.textContent = 'Task title cannot be empty';
    return;
  }

  if (taskType === '') {
    taskError.textContent = 'Task type cannot be empty';
    return;
  }

  taskError.textContent = ''; // clear my previous error

  const newTask = createTask(taskTitle, taskType);
  tasks.push(newTask);
  saveUpdateAndRender();
  form.reset();
});

// returning an object
function createTask(title, type) {
  return { 
    id: Date.now(), 
    title,
    type
  };
}

function markAsCompleted(taskId) {
  const target = tasks.find((t) => t.id === taskId);
  if (!target) return;

  target.type = 'Completed';
  saveUpdateAndRender();
}

function deleteTask(taskId) {
  tasks = tasks.filter((t) => t.id !== taskId);
  saveUpdateAndRender();
}

function saveUpdateAndRender() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

// rendering process
function renderTasks() {
  pendingList.innerHTML = '';
  completedList.innerHTML = '';
  taskError.textContent = '';

  let pendingCount = 0;
  let completedCount = 0;

  for (let i = 0; i < tasks.length; i++) {
    const currentTask = tasks[i];
    const card = document.createElement('div');
    card.className = 'task-card';

    const title = document.createElement('p');
    title.className = 'task-title';
    title.textContent = currentTask.title;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => 
      deleteTask(currentTask.id)); //call the delete task function

    card.appendChild(title);

    if (currentTask.type === 'In Progress') {
      pendingCount++;

      const completedBtn = document.createElement('button');
      completedBtn.className = 'btn btn-complete';
      completedBtn.type = 'button';
      completedBtn.textContent = 'Completed';
      completedBtn.addEventListener('click', () => markAsCompleted(currentTask.id));

      actions.appendChild(completedBtn);
      actions.appendChild(deleteBtn);

      card.appendChild(actions);

      pendingList.appendChild(card);
    } else {
      completedCount++;

      actions.appendChild(deleteBtn);
      card.appendChild(actions);
      completedList.appendChild(card);
    }
  }

  noTask.textContent = pendingCount === 0 ? 'No Pending task' : '';
  noCTask.textContent = completedCount === 0 ? 'No Completed task' : '';
}

