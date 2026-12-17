const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = contactForm.querySelector(".form-status");
    status.textContent = "Pesan siap dikirim. Terima kasih sudah menyapa!";
    contactForm.reset();
  });
}

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.querySelector(".todo-list");

if (todoForm && todoInput && todoList) {
  const todoCount = document.getElementById("todo-count");
  const todoSummary = document.getElementById("todo-summary");
  const todoEmpty = document.getElementById("todo-empty");
  const clearCompleted = document.getElementById("clear-completed");
  const storageKey = "efendi-todo-list";

  let todos = JSON.parse(localStorage.getItem(storageKey) || "[]");

  function saveTodos() {
    localStorage.setItem(storageKey, JSON.stringify(todos));
  }

  function updateSummary() {
    const completed = todos.filter((todo) => todo.completed).length;
    todoCount.textContent = completed;
    todoSummary.textContent = `${todos.length} tugas tersimpan`;
    todoEmpty.hidden = todos.length !== 0;
    clearCompleted.hidden = completed === 0;
  }

  function renderTodos() {
    todoList.replaceChildren();

    todos.forEach((todo) => {
      const item = document.createElement("li");
      item.className = `todo-item${todo.completed ? " completed" : ""}`;

      const label = document.createElement("label");
      label.className = "todo-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.completed;
      checkbox.setAttribute("aria-label", `Selesaikan ${todo.text}`);

      const checkmark = document.createElement("span");
      checkmark.className = "custom-check";
      checkmark.setAttribute("aria-hidden", "true");

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      label.append(checkbox, checkmark, text);

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-btn";
      deleteButton.textContent = "×";
      deleteButton.setAttribute("aria-label", `Hapus ${todo.text}`);

      checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        item.classList.toggle("completed", todo.completed);
        saveTodos();
        updateSummary();
      });

      deleteButton.addEventListener("click", () => {
        todos = todos.filter((entry) => entry.id !== todo.id);
        saveTodos();
        renderTodos();
      });

      item.append(label, deleteButton);
      todoList.appendChild(item);
    });

    updateSummary();
  }

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    todos.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      text: taskText,
      completed: false,
    });

    todoForm.reset();
    todoInput.focus();
    saveTodos();
    renderTodos();
  });

  clearCompleted.addEventListener("click", () => {
    todos = todos.filter((todo) => !todo.completed);
    saveTodos();
    renderTodos();
  });

  renderTodos();
}
