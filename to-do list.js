const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');
const taskCountDown = document.getElementById('taskCountDown');
const addTask = () => {
    if (taskInput.value.trim() === '') return;
    const taskItem = document.createElement('li');
    taskItem.innerHTML = `
        <input type="checkbox">
        <span></span>
        <button class="deleteTask">X</button>
    `;
    taskItem.querySelector('span').textContent = taskInput.value;
    taskList.appendChild(taskItem);
    taskInput.value = '';
    updateCount();
}
taskInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
        updateCount();
    }
});
addTaskButton.addEventListener('click', addTask);

const updateCount = () => {
  const total = taskList.children.length;
  const done = taskList.querySelectorAll('input:checked').length;
  taskCountDown.textContent = `${total - done} of ${total} left`;
};
taskList.addEventListener('click', (event) => {
  if (event.target.classList.contains('deleteTask')) {
    event.target.parentElement.remove();
    updateCount();
  }
});
taskList.addEventListener('change', (event) => {
  if (event.target.type === 'checkbox') {
    updateCount();
  }
});
