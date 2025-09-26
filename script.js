const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

function loadTasks() {
  taskList.innerHTML = '';
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  tasks.forEach((t, index) => {
    const div = document.createElement('div');
    div.className = 'task';

    div.innerHTML = `
      <strong>${t.title}</strong> - ${t.status || 'Pendiente'}<br>
      ${t.description || ''}<br>
      Asignado a: ${t.assignedTo || 'N/A'}<br>
      Vence: ${t.dueDate ? new Date(t.dueDate).toLocaleDateString() : 'N/A'}<br>
      <button onclick="deleteTask(${index})">Eliminar</button>
    `;

    taskList.appendChild(div);
  });
}

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const newTask = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    assignedTo: document.getElementById('assignedTo').value,
    dueDate: document.getElementById('dueDate').value,
    status: 'Pendiente'
  };

  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));

  taskForm.reset();
  loadTasks();
});


function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  loadTasks();
}


loadTasks();
