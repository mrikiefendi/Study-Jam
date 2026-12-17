const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.querySelector(".todo-list");

function setupTodoItem(item) {
  const checkbox = item.querySelector('input[type="checkbox"]');
  const deleteButton = item.querySelector(".delete-btn");

  item.classList.toggle("completed", checkbox.checked);

  checkbox.addEventListener("change", function () {
    item.classList.toggle("completed", checkbox.checked);
  });

  deleteButton.addEventListener("click", function () {
    item.remove();
  });
}

document.querySelectorAll(".todo-list li").forEach(function (item) {
  setupTodoItem(item);
});

if (todoForm && todoInput && todoList) {
  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();
    if (!taskText) return;

    const item = document.createElement("li");
    item.className = "todo-item";

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = taskText;

    label.append(checkbox, text);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Hapus";

    item.append(label, deleteButton);
    todoList.appendChild(item);
    setupTodoItem(item);

    todoForm.reset();
    todoInput.focus();
  });
}
