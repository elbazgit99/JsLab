// First visit: loads your three default tasks.

// After adding tasks: loads saved tasks.

// After refreshing: restores saved tasks.

let tasks = JSON.parse(localStorage.getItem('newTasks')) || [
  { id: 1, title: "Read the DOM chapter", done: true },
  { id: 2, title: "Practise filter()", done: false },
  { id: 3, title: "Build the todo list", done: false },
];

function saveTasks(){localStorage.setItem("newTasks", JSON.stringify(tasks))}

const urderedList = document.querySelector("#todo-list");
const count = document.querySelector("#todo-count");

const createTaskInput = document.getElementById("todo-input");
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", createTask);

function renderTasks(displayTasks = tasks) {
  urderedList.replaceChildren();

  displayTasks.forEach((task) => {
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
    if (task.done) {
      checkListBtn.checked = true; //////
      taskTitle.classList.add("done"); ///
      return  
    }
  });
}
renderTasks();


function createTask(event) {
  event.preventDefault();
  if (!inputValidator()) {
    return false
  }
  let newTask = {
    id: Date.now(), // crypto.randomUUID()
    title: createTaskInput.value,
    done: false,
  };
  tasks.unshift(newTask);
  saveTasks()

  console.log(tasks);
  createTaskInput.value = "";
  renderTasks();
}
// return input.property = value returns the assigned value, not a validation result.
function setRequired(input,boolean){ input.required = boolean 
  if (boolean) {
    return input.value.trim() !== '' 
  }
  return true
 } 

function setLength(input, length){ input.minLength = length
  return input.value.trim().length >= length
}

// Better approach: Create the error element once, outside the function,
//  and update its textContent whenever validation runs. This prevents duplicate error messages.
let insertInElement = document.querySelector('h1')
let errorMsg = document.createElement('small')
errorMsg.style.color = "red"
insertInElement.after(errorMsg)

function inputValidator() {
  errorMsg.textContent =''
  try {
    // insertInElement.nextElementSibling = errorMsg  nextElementSibling is read-only
    if (!setLength(createTaskInput,3)) {throw new Error(`minimum length for this input is: 3`)}
    if (!setRequired(createTaskInput,true)) { throw new Error(`this input is required`)}
    return true
  } catch (err) {
    errorMsg.textContent = err
    return false
  }
}
// inputValidator()



function markTask(event) {
  const checkedTitle = event.target.nextElementSibling;
  const hasChecked = event.target.checked;
  const checkedId = Number(event.target.parentElement.dataset.tskId);

  checkedTitle.classList.toggle("done", hasChecked);
  const eachTask = tasks.find((task) => task.id === checkedId);
  eachTask.done = hasChecked;
  saveTasks() // When marking a task as done: 
}

function removeTask(taskId) {
  tasks = tasks.filter((task) => taskId !== task.id);
  saveTasks() ///////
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
