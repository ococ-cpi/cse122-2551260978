(function () {
  "use strict";

  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const todoList = document.getElementById("todo-list");
  const pendingCount = document.getElementById("pending-count");

  let tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
  ];
  let nextId = 4;

  function updatePendingCount() {
    const remaining = tasks.filter(function (task) {
      return !task.done;
    }).length;
    pendingCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
  }

  function renderTasks() {
    todoList.innerHTML = "";
    const fragment = document.createDocumentFragment();

    tasks.forEach(function (task) {
      const li = document.createElement("li");
      li.className = task.done ? "todo-item done" : "todo-item";
      li.dataset.id = String(task.id);

      const content = document.createElement("div");
      content.className = "todo-content";
      content.setAttribute("role", "button");
      content.setAttribute("tabindex", "0");
      content.setAttribute("aria-pressed", String(task.done));

      const checkbox = document.createElement("span");
      checkbox.className = "todo-checkbox";
      checkbox.setAttribute("aria-hidden", "true");

      const textSpan = document.createElement("span");
      textSpan.className = "todo-text";
      textSpan.textContent = task.text;

      content.appendChild(checkbox);
      content.appendChild(textSpan);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "Xoá";
      deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);

      li.appendChild(content);
      li.appendChild(deleteBtn);
      fragment.appendChild(li);
    });

    todoList.appendChild(fragment);
    updatePendingCount();
  }

  function addTask(rawText) {
    const text = rawText.trim();
    if (!text) {
      todoInput.focus();
      return;
    }

    tasks.push({
      id: nextId++,
      text: text,
      done: false
    });

    todoInput.value = "";
    todoInput.focus();
    renderTasks();
  }

  function toggleTask(id) {
    const target = tasks.find(function (task) {
      return task.id === id;
    });
    if (!target) {
      return;
    }

    target.done = !target.done;
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });
    renderTasks();
  }

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTask(todoInput.value);
  });

  todoList.addEventListener("click", function (event) {
    const li = event.target.closest(".todo-item");
    if (!li) {
      return;
    }

    const id = Number(li.dataset.id);

    if (event.target.closest(".delete-btn")) {
      deleteTask(id);
      return;
    }

    if (event.target.closest(".todo-content")) {
      toggleTask(id);
    }
  });

  todoList.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    const content = event.target.closest(".todo-content");
    if (!content) {
      return;
    }

    event.preventDefault();
    const li = content.closest(".todo-item");
    if (li) {
      toggleTask(Number(li.dataset.id));
    }
  });

  renderTasks();
})();
