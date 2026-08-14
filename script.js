const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const clearAll = document.getElementById("clearAll");
const clearCompleted = document.getElementById("clearCompleted");

const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");
const progressPercent = document.getElementById("progressPercent");

const taskCount = document.getElementById("taskCount");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const themeBtn = document.getElementById("themeBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


/* SAVE TASKS */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


/* ADD TASK */

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }


    const task = {

        id: Date.now(),

        text: text,

        date: taskDate.value,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    taskInput.value = "";

    taskDate.value = "";

    displayTasks();

}


/* DISPLAY TASKS */

function displayTasks() {

    taskList.innerHTML = "";


    const searchText =
        searchInput.value.toLowerCase();


    let filteredTasks = tasks.filter(task => {

        const matchesSearch =
            task.text
                .toLowerCase()
                .includes(searchText);


        if (currentFilter === "active") {

            return !task.completed && matchesSearch;

        }


        if (currentFilter === "completed") {

            return task.completed && matchesSearch;

        }


        return matchesSearch;

    });


    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task";


        if (task.completed) {

            li.classList.add("completed");

        }


        li.innerHTML = `

            <input
                type="checkbox"
                class="task-check"
                ${task.completed ? "checked" : ""}
            >

            <div class="task-content">

                <div class="task-text">
                    ${escapeHTML(task.text)}
                </div>

                ${
                    task.date
                    ?
                    `<div class="task-date">
                        📅 ${task.date}
                    </div>`
                    :
                    ""
                }

            </div>

            <div class="task-actions">

                <button class="edit-btn">
                    ✏️
                </button>

                <button class="delete-btn">
                    🗑️
                </button>

            </div>

        `;


        /* COMPLETE */

        li.querySelector(".task-check")
            .addEventListener("change", () => {

                task.completed =
                    !task.completed;

                saveTasks();

                displayTasks();

            });


        /* EDIT */

        li.querySelector(".edit-btn")
            .addEventListener("click", () => {

                const newText =
                    prompt(
                        "Edit your task:",
                        task.text
                    );


                if (
                    newText !== null &&
                    newText.trim() !== ""
                ) {

                    task.text =
                        newText.trim();

                    saveTasks();

                    displayTasks();

                }

            });


        /* DELETE */

        li.querySelector(".delete-btn")
            .addEventListener("click", () => {

                tasks =
                    tasks.filter(
                        t => t.id !== task.id
                    );

                saveTasks();

                displayTasks();

            });


        taskList.appendChild(li);

    });


    updateStatistics();

}


/* STATISTICS */

function updateStatistics() {

    const total = tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const active = total - completed;


    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }


    totalTasks.textContent = total;

    activeTasks.textContent = active;

    completedTasks.textContent =
        completed;

    progressPercent.textContent =
        percentage + "%";


    progressFill.style.width =
        percentage + "%";


    progressText.textContent =
        `${completed} of ${total} completed`;


    if (active === 1) {

        taskCount.textContent =
            "1 task remaining";

    } else {

        taskCount.textContent =
            `${active} tasks remaining`;

    }

}


/* FILTER */

document.querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter")
                .forEach(btn =>
                    btn.classList.remove("active")
                );


            button.classList.add("active");


            currentFilter =
                button.dataset.filter;


            displayTasks();

        });

    });


/* SEARCH */

searchInput.addEventListener(
    "input",
    displayTasks
);


/* ENTER KEY */

taskInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


/* ADD BUTTON */

addBtn.addEventListener(
    "click",
    addTask
);


/* CLEAR ALL */

clearAll.addEventListener(
    "click",
    () => {

        if (tasks.length === 0) {

            return;

        }


        const confirmDelete =
            confirm(
                "Delete all tasks?"
            );


        if (confirmDelete) {

            tasks = [];

            saveTasks();

            displayTasks();

        }

    }
);


/* CLEAR COMPLETED */

clearCompleted.addEventListener(
    "click",
    () => {

        tasks =
            tasks.filter(
                task => !task.completed
            );

        saveTasks();

        displayTasks();

    }
);


/* DARK MODE */

themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        if (
            document.body.classList.contains("dark")
        ) {

            themeBtn.textContent = "☀️";

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            themeBtn.textContent = "🌙";

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }
);


/* LOAD THEME */

if (
    localStorage.getItem("theme") === "dark"
) {

    document.body.classList.add("dark");

    themeBtn.textContent = "☀️";

}


/* SECURITY */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* INITIAL DISPLAY */

displayTasks();