const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const emptyMessage = document.querySelector("#emptyMessage");

function updateEmptyMessage() {
  emptyMessage.hidden = taskList.children.length > 0;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const task = taskInput.value.trim();
  if (!task) {
    taskInput.focus();
    return;
  }

  const li = document.createElement("li");
  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task;

  const editButton = document.createElement("button");
  editButton.className = "edit";
  editButton.textContent = "Edit";

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete";
  deleteButton.textContent = "Delete";

  text.addEventListener("click", () => text.classList.toggle("completed"));

  editButton.addEventListener("click", () => {
    const updated = prompt("Edit task:", text.textContent);
    if (updated !== null && updated.trim()) text.textContent = updated.trim();
  });

  deleteButton.addEventListener("click", () => {
    li.remove();
    updateEmptyMessage();
  });

  li.append(text, editButton, deleteButton);
  taskList.appendChild(li);
  taskInput.value = "";
  taskInput.focus();
  updateEmptyMessage();
});
updateEmptyMessage();
