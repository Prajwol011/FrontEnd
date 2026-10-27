const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompleted = document.querySelector("#clearCompleted");
const taskCount = document.querySelector("#taskCount");

let tasks = [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if(saved) {
        tasks = JSON.parse(saved);
    }
}

addBtn.addEventListener("click", function() {
    const text = taskInput.value.trim();
    if(text === "") return;

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks(); 
    renderTasks();
    taskInput.value = "";
});

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;
    if(currentFilter === "active") {
        filteredTasks = tasks.filter(task => task.completed === false);
    } else if(currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed === true);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <input type="checkbox">
            <span>${task.text}</span>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        taskList.appendChild(li);

        const checkbox = li.querySelector("input[type='checkbox']");
        checkbox.checked = task.completed;
        checkbox.addEventListener("click", function() {
            task.completed = !task.completed;
            saveTasks(); 
            renderTasks();
        });

        const deleteBtn = li.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", function() {
            const id = Number(this.dataset.id);
            tasks = tasks.filter(task => task.id !== id);
            saveTasks(); 
            renderTasks();
        });
    });

    const activeTasks = tasks.filter(task => task.completed === false);
    taskCount.textContent = `${activeTasks.length} tasks left`;
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        currentFilter = this.dataset.filter;
        filterBtns.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        renderTasks();
    });
});

clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => task.completed === false);
    saveTasks(); 
    renderTasks();
});

loadTasks();
renderTasks();