const taskList = document.getElementById("taskList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

window.onload = function () {
    taskList.innerHTML = localStorage.getItem("tasks") || "";
    updateProgress();
};

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");

    const taskText = taskInput.value.trim();
    const date = dateInput.value;

    if (!taskText) {
        alert("Please enter a study task.");
        return;
    }

    const taskDate = date ? formatDate(date) : "No deadline";

    const li = document.createElement("li");
    li.innerHTML = `
        <div>
            <span>${taskText}</span>
            <span class="task-meta">${taskDate}</span>
        </div>
        <div class="task-actions">
            <button class="completeBtn" onclick="completeTask(this)" title="Mark complete">✔</button>
            <button class="deleteBtn" onclick="deleteTask(this)" title="Remove task">❌</button>
        </div>
    `;

    taskList.appendChild(li);
    saveData();
    updateProgress();

    taskInput.value = "";
    dateInput.value = "";
}

function completeTask(button) {
    const li = button.closest("li");
    li.classList.toggle("completed");
    saveData();
    updateProgress();
}

function deleteTask(button) {
    const li = button.closest("li");
    li.remove();
    saveData();
    updateProgress();
}

function saveData() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

function updateProgress() {
    const tasks = document.querySelectorAll("#taskList li");
    const completed = document.querySelectorAll("#taskList li.completed");
    const percent = tasks.length === 0 ? 0 : Math.round((completed.length / tasks.length) * 100);

    progressText.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
}

function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(date);
}
