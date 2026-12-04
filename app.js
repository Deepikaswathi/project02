
// Get HTML elements

const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");

const pendingTasks = document.getElementById("pendingTasks");

const completedTasks = document.getElementById("completedTasks");

const clearBtn = document.getElementById("clearBtn");


// Load tasks from LocalStorage

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch (error) {
    tasks = [];
}


// Save tasks to LocalStorage

function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

}


// Update task statistics

function updateStats() {

    totalTasks.textContent = tasks.length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

}


// Display tasks on the webpage

function displayTasks() {

    taskList.innerHTML = "";

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Left section

        const leftDiv = document.createElement("div");

        leftDiv.className = "task-left";

        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });

        // Task text

        const span = document.createElement("span");

        span.className = "task-text";

        span.textContent = task.text;

        leftDiv.appendChild(checkbox);

        leftDiv.appendChild(span);

        // Delete button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(t => t.id !== task.id);

            saveTasks();

            displayTasks();

        });

        // Add elements to task list

        li.appendChild(leftDiv);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateStats();

}


// Add a new task

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }

    const newTask = {

        id: Date.now() + Math.random(),

        text: taskText,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

}


// Add button click event

addBtn.addEventListener("click", addTask);


// Enter key event

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Clear completed tasks

clearBtn.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    displayTasks();

});


// Display saved tasks when page loads

displayTasks();
