function addTask() {

  const taskInput = document.getElementById("taskInput");
  const taskDate = document.getElementById("taskDate");
  const taskList = document.getElementById("taskList");

  const taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  li.innerHTML = `
    <strong>${taskText}</strong><br>
    <small>${taskDate.value}</small>

    <div class="task-buttons">
      <button onclick="completeTask(this)">Complete</button>
      <button onclick="editTask(this)">Edit</button>
      <button onclick="deleteTask(this)">Delete</button>
    </div>
  `;

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
}

function completeTask(button) {
  const li = button.parentElement.parentElement;
  li.classList.toggle("completed");
}

function deleteTask(button) {
  const li = button.parentElement.parentElement;
  li.remove();
}

function editTask(button) {

  const li = button.parentElement.parentElement;

  const taskText = li.querySelector("strong");

  const newTask = prompt("Edit Task", taskText.innerText);

  if (newTask !== null) {
    taskText.innerText = newTask;
  }
}