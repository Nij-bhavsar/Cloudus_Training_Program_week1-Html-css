const taskForm = document.querySelector(".formtext");
const taskNameInput = document.querySelector("#task-name");
const taskPriorityInput = document.querySelector("#task-priority");
const taskList = document.querySelector("#task-list");
const totalTasksCount = document.querySelector("#total-tasks");
const completedTasksCount = document.querySelector("#completed-tasks");
const highPriorityTasksCount = document.querySelector("#high-priority-tasks");
const serverMessage = document.querySelector("#server-message");
const API_URL = "http://localhost:3000/tasks";

let tasks = [];

function renderTasks() {
    taskList.replaceChildren();

    tasks.forEach((task, index) => {
        const row = document.createElement("tr");
        const numberCell = document.createElement("td");
        const completedCell = document.createElement("td");
        const nameCell = document.createElement("td");
        const priorityCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const checkbox = document.createElement("input");
        const deleteButton = document.createElement("button");

        numberCell.textContent = index + 1;
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", `Mark ${task.name} as completed`);
        checkbox.addEventListener("change", async () => {
            checkbox.disabled = true;
            try {
                await fetch(`${API_URL}/${encodeURIComponent(task.id)}`, {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ completed: checkbox.checked })
                }).then((response) => {
                    if (!response.ok) throw new Error("Could not update task");
                });
                task.completed = checkbox.checked;
                serverMessage.textContent = "";
                renderTasks();
            } catch (error) {
                checkbox.checked = task.completed;
                checkbox.disabled = false;
                serverMessage.textContent = "Could not update the task. Make sure JSON Server is running.";
            }
        });
        completedCell.append(checkbox);
        nameCell.textContent = task.name;
        priorityCell.textContent = task.priority;
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", async () => {
            deleteButton.disabled = true;
            try {
                const response = await fetch(`${API_URL}/${encodeURIComponent(task.id)}`, { method: "DELETE" });
                if (!response.ok) throw new Error("Could not delete task");
                tasks.splice(index, 1);
                serverMessage.textContent = "";
                renderTasks();
            } catch (error) {
                deleteButton.disabled = false;
                serverMessage.textContent = "Could not delete the task. Make sure JSON Server is running.";
            }
        });
        actionCell.append(deleteButton);
        row.append(numberCell, completedCell, nameCell, priorityCell, actionCell);
        taskList.append(row);
    });

    totalTasksCount.textContent = tasks.length;
    completedTasksCount.textContent = tasks.filter((task) => task.completed).length;
    highPriorityTasksCount.textContent = tasks.filter((task) => task.priority === "High").length;
}

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = taskNameInput.value.trim();
    if (!name) return;

    const submitButton = taskForm.querySelector("button[type=\"submit\"]");
    submitButton.disabled = true;
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, priority: taskPriorityInput.value, completed: false })
        });
        if (!response.ok) throw new Error("Could not save task");

        tasks.push(await response.json());
        taskForm.reset();
        serverMessage.textContent = "";
        renderTasks();
    } catch (error) {
        serverMessage.textContent = "Could not save the task. Make sure JSON Server is running.";
    } finally {
        submitButton.disabled = false;
    }
});

async function loadTasks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Could not load tasks");
        tasks = await response.json();
        serverMessage.textContent = "";
        renderTasks();
    } catch (error) {
        serverMessage.textContent = "Could not connect to JSON Server. From the Task Board folder, run npm install, then npm run server.";
    }
}

loadTasks();
