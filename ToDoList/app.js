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

    list.addEventListener("change", function markTask(event, checkedTitle) {
      // yyy.addEventListener("change", function(event) {
      //     let parent = event.target.closest(".parent");
      //     let xx = parent.querySelector("#xx");

      //     if (event.target.checked) {
      //         xx.style.textDecoration = "line-through";
      //     } else {
      //         xx.style.textDecoration = "none";
      //     }
      // });
      checkedTitle = event.target.nextElementSibling;
      //   let isChecked = checkedTitle.querySelector(".titles");
      let hasChecked = event.target.checked;
      let checkedStyle = checkedTitle.style.textDecoration = "line-through"
      let uncheckedStyle = checkedTitle.style.textDecoration = "none"
      hasChecked ? checkedStyle : uncheckedStyle
    })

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

// listeninElem ,checkedWrapper ,lineThroght,
function markTask(event) {
  let checkedElemnt = event.currentTarget.closest(".");
}

function removeTask() {}

function filterByStatus(done, status) {}
