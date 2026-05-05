let taskList = document.getElementById("taskList");

// Load saved tasks
window.onload = function () {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
    updateProgress();
};

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let dateInput = document.getElementById("dateInput");

    let taskText = taskInput.value;
    let date = dateInput.value;

    if (taskText === "") {
        alert("Enter task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText} (${date})</span>
        <div>
            <button onclick="completeTask(this)">✔</button>
            <button class="deleteBtn" onclick="deleteTask(this)">❌</button>
        </div>
    `;

    taskList.appendChild(li);

    saveData();
    updateProgress();

    taskInput.value = "";
    dateInput.value = "";
}

// Mark complete
function completeTask(btn) {
    let li = btn.parentElement.parentElement;
    li.classList.toggle("completed");

    saveData();
    updateProgress();
}

// Delete task
function deleteTask(btn) {
    let li = btn.parentElement.parentElement;
    li.remove();

    saveData();
    updateProgress();
}

// Save to local storage
function saveData() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Progress calculation
function updateProgress() {
    let tasks = document.querySelectorAll("li");
    let completed = document.querySelectorAll(".completed");

    let percent = tasks.length === 0 ? 0 : (completed.length / tasks.length) * 100;

    document.getElementById("progressText").innerText =
        "Progress: " + Math.round(percent) + "%";
}