let tasks = [
  { id: 1, title: "Read the DOM chapter", done: true },
  { id: 2, title: "Practise filter()", done: false },
  { id: 3, title: "Build the todo list", done: false },
];

const urderedList = document.querySelector("#todo-list");
const count = document.querySelector("#todo-count");

const createTaskInput = document.getElementById("todo-input");
const addBtn = document.getElementById("addBtn");

function createTask(event) {
  event.preventDefault()
  inputValidator()
  let newTask = {
    id: Date.now(), // crypto.randomUUID()
    title : createTaskInput.value,
    done : false
  };
  tasks.push(newTask)
  console.log(tasks);
  createTaskInput.value = ''
  renderTasks()
}

function inputValidator() {
  
}

addBtn.addEventListener('click', createTask)

function renderTasks(displayTasks = tasks) {
  urderedList.replaceChildren();

  displayTasks.forEach((task) => {
    
if(!task.done){   
   const list = document.createElement("li");
    list.classList.add("lists");
    list.dataset.tskId = task.id;
    list.addEventListener("change", markTask);

    const checkListBtn = document.createElement("input");
    checkListBtn.type = "checkbox";

    const taskTitle = document.createElement("span");
    taskTitle.classList.add("titles");
    taskTitle.textContent = task.title;
    taskTitle.value = task.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "⛌";
    deleteBtn.classList.add("deleteBtns");

    deleteBtn.addEventListener("click", () => {
      removeTask(task.id);
    });
    list.append(checkListBtn, taskTitle, deleteBtn);
    urderedList.append(list);
  }
    else{
         const list = document.createElement("li");
    list.classList.add("lists");
    list.dataset.tskId = task.id;
    list.addEventListener("change", markTask);

    const checkListBtn = document.createElement("input");
    checkListBtn.type = "checkbox";
    checkListBtn.checked = true
    const taskTitle = document.createElement("span");
    taskTitle.classList.add("done", "titles");
    taskTitle.textContent = task.title;
    taskTitle.value = task.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "⛌";
    deleteBtn.classList.add("deleteBtns");

    deleteBtn.addEventListener("click", () => {
      removeTask(task.id);
    });
    list.append(checkListBtn, taskTitle, deleteBtn);
    urderedList.append(list);
    }
  });
}
renderTasks();

function markTask(event) {
  const checkedTitle = event.target.nextElementSibling;
  const hasChecked = event.target.checked;
  const checkedId = Number(event.target.parentElement.dataset.tskId);

    checkedTitle.classList.toggle("done", hasChecked);
  const eachTask = tasks.find((task) => task.id === checkedId);
  eachTask.done = hasChecked;
}

function removeTask(taskId) {
  tasks = tasks.filter((task) => taskId !== task.id);
  renderTasks();
  return;
}

// function removeTask(taskId) {
//     let index = tasks.findIndex(task => task.id === taskId);

//     if (index !== -1) {
//         tasks.splice(index, 1);
//     }

//     renderTasks();
// }
const dataFiltersRadios = document.querySelectorAll(`[name='dataFilters']`);
function filterStatus() {
  dataFiltersRadios.forEach((radio) => {
    radio.addEventListener("change", function filterTodo() {
      let filteredStatus;
      if (radio.dataset.filter === "all") {
        filteredStatus = tasks;
      } else if (radio.dataset.filter === "active") {
        // filteredTasks = tasks.filter(task => task.done === false);
        filteredStatus = tasks.filter((task) => !task.done);
      } else if (radio.dataset.filter === "done") {
        // filteredTasks = tasks.filter(task => task.done === true);
        filteredStatus = tasks.filter((task) => task.done);
      }
      renderTasks(filteredStatus);
    });
  });
}
filterStatus();
