


// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const taskCount = document.getElementById("taskCount");

const clearCompletedBtn = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter");



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// ADD NEW TASK


function addTask() {

    const taskName = taskInput.value.trim();

    // Check empty input
    if (taskName === "") {
        taskInput.focus();
        return;
    }

    // Create task object
    const newTask = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        text: taskName,
        completed: false
    };

    // Add task to array
    tasks.push(newTask);

    // Save and update
    saveTasks();
    renderTasks();

    // Clear input
    taskInput.value = "";
    taskInput.focus();
}

// CLICK EVENT LISTENER
addButton.addEventListener("click", addTask);

// ENTER KEY EVENT LISTENER
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }

});


// DISPLAY TASKS - DOM MANIPULATION


function renderTasks() {

    // Clear previous list
    taskList.innerHTML = "";

    // Filter tasks
    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    // Display empty message
    emptyState.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    // Create HTML elements dynamically
    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Create checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Mark task completed");

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        // Create task text
        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;

        // Create delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.setAttribute("aria-label", "Delete task");

        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Add elements to list
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateStats();
}

// MARK TASK AS COMPLETED


function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();
    renderTasks();
}

// DELETE TASK


function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}


// UPDATE TASK STATISTICS


function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    taskCount.textContent =
        `${pending} task${pending !== 1 ? "s" : ""} remaining`;

    clearCompletedBtn.disabled = completed === 0;

    clearCompletedBtn.style.opacity =
        completed === 0 ? "0.5" : "1";
}


// FILTER TASKS


filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // Remove previous active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Highlight selected filter
        button.classList.add("active");

        renderTasks();

    });

});


// CLEAR COMPLETED TASKS


clearCompletedBtn.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    renderTasks();

});


// INITIALIZE APPLICATION

// Display saved tasks when page loads
renderTasks();
