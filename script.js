// Selección de elementos principales
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

// Función para guardar las tareas en localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".task-item span").forEach(task => {
    tasks.push(task.textContent);
});

localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Función para crear un nuevo elemento de tarea
function createTaskElement(taskText) {
    const li = document.createElement("li");
    li.className = "task-item";

  // Texto de la tarea
const span = document.createElement("span");
span.textContent = taskText;

  // Botón eliminar
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Eliminar";
deleteBtn.className = "delete-btn";

  // Evento eliminar
deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
});

li.appendChild(span);
li.appendChild(deleteBtn);
taskList.appendChild(li);

saveTasks();
}

// Evento para agregar tarea
addTaskBtn.addEventListener("click", () => {
const taskText = taskInput.value.trim();
if (taskText !== "") {
    createTaskElement(taskText);
    taskInput.value = ""; // limpiar input
}
});

// Permitir "Enter" para agregar también
taskInput.addEventListener("keypress", (e) => {
if (e.key === "Enter") {
    addTaskBtn.click();
}
});

// Función para cargar las tareas al iniciar
function loadTasks() {
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks.forEach(task => createTaskElement(task));
}

// Llamar al cargar la página
loadTasks();
