// The HTML and CSS are ready (index.html, style.css): you only write JavaScript.

let tasks = [
  { id: 1, title: "Read the DOM chapter", done: true },
  { id: 2, title: "Practise filter()", done: false },
  { id: 3, title: "Build the todo list", done: false },
];

const urderedList = document.querySelector("#todo-list");
const count = document.querySelector("#todo-count");

function renderTasks() {
  // urderedList.replaceChildren()
  tasks.forEach((task) => {
    const list = document.createElement("li");
    list.classList.add("lists");
    list.dataset.tskId = task.id;

    list.addEventListener("change",markTask)

    const checkListBtn = document.createElement("input");
    checkListBtn.type = "checkbox";

    const taskTitle = document.createElement("span");
    taskTitle.classList.add("titles");
    taskTitle.textContent = task.title;
    taskTitle.value = task.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "⛌";
    deleteBtn.classList.add("deleteBtns");

    list.append(checkListBtn, taskTitle, deleteBtn);
    urderedList.append(list);

    // list.style.display = "flex"
    // list.style.justifyContent = "space-between"
  });
}
renderTasks();

function markTask(event) {
  checkedTitle = event.target.nextElementSibling;
  let hasChecked = event.target.checked;
  checkedTitle.classList.toggle('done', hasChecked)
  // hasChecked ? checkedStyle : uncheckedStyle
}

function removeTask() { }

function filterByTaskStatus(done, status) { }
