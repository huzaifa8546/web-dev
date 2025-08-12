document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => renderTask(task));
  //add a task

  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    // checking if somebody is directly hitting the task button or writing an input
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTaks();
    renderTask(newTask);
    //clear the input

    todoInput.value = "";
    console.log(tasks);
  });

  //read from the local storage

  function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);
    if (task.comeplete) li.classList.add("completed");
    li.innerHTML = `
      <span>${task.text}</span>
      <button>delete</button>
      `;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTaks();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTaks();
    });

    todoList.appendChild(li);
  }

  //from the array to local storage

  function saveTaks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
