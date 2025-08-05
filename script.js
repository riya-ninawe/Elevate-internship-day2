let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const searchInput = document.getElementById("searchInput");

// Load tasks on page load
window.onload = () => {
  renderTasks();
};

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  const task = {
    text: taskText,
    completed: false,
    time: new Date().toLocaleString()
  };

  tasks.push(task);
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function renderTasks(filtered = tasks) {
  taskList.innerHTML = "";

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const content = document.createElement("div");
    content.className = "task-content";
    content.innerHTML = `
      <p>${task.text}</p>
      <span class="time">${task.time}</span>
    `;

    content.addEventListener("click", () => toggleComplete(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteTask(index);
    };

    li.appendChild(content);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function clearAll() {
  if (confirm("Clear all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
}

function deleteCompleted() {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
}

function filterTasks() {
  const query = searchInput.value.toLowerCase();
  const filtered = tasks.filter(task =>
    task.text.toLowerCase().includes(query)
  );
  renderTasks(filtered);
}

// Keyboard support
taskInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") addTask();
});
