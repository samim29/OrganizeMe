const button = document.querySelector("button");
const inputField = document.querySelector(".inputbar");
const taskContainer = document.querySelector(".taks-container");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add Task
function addTask() {
    const text = inputField.value.trim();
    if (!text) return;

    tasks.push({
        text: text,
        completed: false
    });

    saveTask();
    displayTask();
    inputField.value = "";
}

// Save to LocalStorage
function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks on screen
function displayTask() {
    taskContainer.innerHTML = ""; 

    const list = document.createElement("ul");

    tasks.forEach((task, i) => {
        const listItem = document.createElement("li");

        listItem.innerHTML = `
            <span onclick="toggle(${i})" class=${task.completed==false? "notdone" : "done"}>${task.text}</span>
            <button class="edit-btn" onclick="update(${i})">Edit</button>
            <button class="delete-btn" onclick="deleteTask(${i})">X</button>
        `;

        list.appendChild(listItem);
    });

    taskContainer.appendChild(list);
}

function update(idx) {
    // Render tasks, but for the selected idx, show input and Save/Cancel
    taskContainer.innerHTML = "";
    const list = document.createElement("ul");
    tasks.forEach((task, i) => {
        const listItem = document.createElement("li");
        if (i === idx) {
            listItem.classList.add("editing");
            listItem.innerHTML = `
                <div class="edit-row">
                    <input type="text" class="inputbar" value="${task.text}" id="edit-input-${i}">
                    <button class="edit-btn" onclick="saveEdit(${i})">Save</button>
                    <button class="delete-btn" onclick="cancelEdit()">Cancel</button>
                </div>
            `;
        } else {
            listItem.innerHTML = `
                <span onclick="toggle(${i})" class=${task.completed==false? "notdone" : "done"}>${task.text}</span>
                <button class="edit-btn" onclick="update(${i})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${i})">X</button>
            `;
        }
        list.appendChild(listItem);
    });
    taskContainer.appendChild(list);
}

// Save edited task
function saveEdit(idx) {
    const input = document.getElementById(`edit-input-${idx}`);
    const newText = input.value.trim();
    if (newText) {
        tasks[idx].text = newText;
        saveTask();
    }
    displayTask();
}

// Cancel editing
function cancelEdit() {
    displayTask();
}

function toggle(idx){
    tasks[idx].completed = !tasks[idx].completed;
    saveTask();
    displayTask();

}

function deleteTask(idx){
    tasks.splice(idx,1);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    displayTask();
}

// Button click
button.addEventListener("click", () => {
    addTask();
});

// Pressing "Enter"
inputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// Load saved tasks on page load
displayTask();