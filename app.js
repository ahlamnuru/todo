const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const countNumber = document.getElementById("count-number");
const clearCompletedButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all"; // can be "all", "active", or "completed"

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored !== null) {
    tasks = JSON.parse(stored);
  }
}

function addTask(text) {
  const newTask = {
    id: Date.now(),        // unique-enough id
    text: text,
    completed: false,      // new tasks start not-done
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;   // flip done ↔ not done
    saveTasks();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);   // keep everyone else
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.completed);  // only keep the not-done ones
  saveTasks();
  renderTasks();
}

function setFilter(filterName) {
  currentFilter = filterName;
  renderTasks();
}

const DELETE_ICON = `
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
       stroke-width="2" stroke="currentColor" class="h-5 w-5">
    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
`;

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className =
    "flex items-center gap-3 px-4 py-3 border-b border-gray-700";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.className = "peer sr-only";
  checkbox.addEventListener("change", () => {
    toggleTask(task.id);       // closure: remembers THIS row's task
  });

  const label = document.createElement("label");
  label.className = "relative flex items-center justify-center shrink-0 cursor-pointer";
  const circle = document.createElement("span");
  circle.className =
    "w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center text-xs text-white " +
    "peer-checked:bg-purple-500 peer-checked:border-purple-500 " +
    "before:content-['✓'] before:hidden peer-checked:before:block";
  label.append(checkbox, circle);

  const text = document.createElement("span");
  text.textContent = task.text;   // user data → textContent, always safe
  text.className = task.completed
    ? "flex-1 text-gray-500 line-through"
    : "flex-1 text-gray-100";

  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("aria-label", "Delete task");
  deleteButton.className = "text-gray-500 hover:text-red-500";
  deleteButton.innerHTML = DELETE_ICON;
  deleteButton.addEventListener("click", () => {
    deleteTask(task.id);       // closure again
  });

  item.append(label, text, deleteButton);
  return item;
}

function updateCount() {
  const remaining = tasks.filter((t) => !t.completed).length;
  countNumber.textContent = remaining;
}

function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((t) => !t.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((t) => t.completed);
  }
  return tasks; // "all"
}

function updateFilterButtons() {
  filterButtons.forEach((button) => {
    if (button.dataset.filter === currentFilter) {
      button.className = "filter-btn text-purple-400 font-semibold";
    } else {
      button.className = "filter-btn hover:text-white";
    }
  });
}

function renderTasks() {
  list.innerHTML = "";
  const visibleTasks = getVisibleTasks();
  for (const task of visibleTasks) {
    list.append(createTaskElement(task));
  }
  updateCount();
  updateFilterButtons();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();            // no page reload, thanks
  const text = input.value.trim();
  if (text === "") return;           // guard: no empty tasks
  addTask(text);
  input.value = "";
  input.focus();
});

clearCompletedButton.addEventListener("click", () => {
  clearCompleted();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setFilter(button.dataset.filter);
  });
});

loadTasks();      
renderTasks();    