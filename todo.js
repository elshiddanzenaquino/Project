let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const saveTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const getTimestamp = () => new Date().toLocaleString();

const addTask = (text) => {
  tasks.push({
    id: crypto.randomUUID(),
    text,
    timestamp: getTimestamp(),
    completed: false,
  });
  saveTasks();
};

const deleteTask = (id) => {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
};

const toggleTask = (id) => {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
  }
};

const editTask = (id, newText) => {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.text = newText;
    saveTasks();
  }
};

const renderTasks = () => {
  const itemList = document.getElementById("item-list");
  itemList.innerHTML = tasks
    .map(
      (task) => `
      <li data-id="${task.id}" class="${task.completed ? "checked" : ""}">
        <span class="task-text">${task.text}</span><br>
        <small class="timestamp">${task.timestamp}</small>

        <button class="edit-btn" title="Edit">✏️</button>
        <button class="close" title="Delete">×</button>
      </li>
    `
    )
    .join("");
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("add-item-form");
  const itemInput = document.getElementById("item-input");
  const itemList = document.getElementById("item-list");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = itemInput.value.trim();
    if (!text) return;

    addTask(text);
    renderTasks();
    form.reset();
  });

  itemList.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    const id = li.dataset.id;

    // DELETE
    if (e.target.classList.contains("close")) {
      deleteTask(id);
      renderTasks();
      return;
    }

    // EDIT BUTTON CLICK
    if (e.target.classList.contains("edit-btn")) {
      startEditing(li, id);
      return;
    }

    // TOGGLE COMPLETE
    if (!e.target.classList.contains("edit-input")) {
      toggleTask(id);
      renderTasks();
    }
  });

  renderTasks();
});

function startEditing(li, id) {
  const textSpan = li.querySelector(".task-text");
  const originalText = textSpan.textContent.trim();

  const input = document.createElement("input");
  input.type = "text";
  input.value = originalText;
  input.className = "edit-input";

  textSpan.replaceWith(input);
  input.focus();

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      finalizeEdit(input, id);
    } else if (e.key === "Escape") {
      cancelEdit(input, originalText);
    }
  });

  input.addEventListener("blur", () => {
    finalizeEdit(input, id);
  });
}

function finalizeEdit(input, id) {
  const newText = input.value.trim();
  if (newText) {
    editTask(id, newText);
  }
  renderTasks();
}

function cancelEdit(input, originalText) {
  input.value = originalText;
  renderTasks();
}
