const inputBox = document.getElementById("inputBox");
const listContainer = document.getElementById("list-container");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function addTask() {
    const text = inputBox.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    inputBox.value = "";

    saveTasks();
    renderTasks();
}


function renderTasks() {
    listContainer.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("checked");
        }

        li.innerHTML = `
            <div class="task-left">
                <div class="check" onclick="toggleTask(${index})">
                    ${task.completed ? '<i class="fa-solid fa-check"></i>' : ''}
                </div>

                <span>${task.text}</span>
            </div>

            <div class="actions">
                <i class="fa-solid fa-pen edit" onclick="editTask(${index})"></i>

                <i class="fa-solid fa-trash delete" onclick="deleteTask(${index})"></i>
            </div>
        `;

        listContainer.appendChild(li);

    });

    updateCounter();
}


function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}


function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }

}


function editTask(index) {

    const updated = prompt("Edit Task", tasks[index].text);

    if (updated !== null && updated.trim() !== "") {

        tasks[index].text = updated.trim();

        saveTasks();
        renderTasks();

    }

}


function updateCounter() {

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    taskCount.innerHTML = `Total: ${total} | Completed: ${completed} | Pending: ${total - completed}`;

}


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


inputBox.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        addTask();
    }

});


renderTasks();