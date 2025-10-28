const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const li = document.createElement('li');
  li.textContent = taskText;
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', e => {
    e.stopPropagation(); 
    li.remove();
  });

  li.appendChild(deleteBtn);
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  taskList.appendChild(li);
  taskInput.value = '';
  taskInput.focus();
}