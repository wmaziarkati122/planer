class Task {
    constructor(id, text, completed = false) {
        this.id = id;
        this.text = text;
        this.completed = completed;
    }
}

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const itemsLeft = document.getElementById('items-left');
const filterBtns = document.querySelectorAll('.filter-btn');
const dateDisplay = document.getElementById('date-display');

let tasks = JSON.parse(localStorage.getItem('my_planner_tasks')) || [];
let currentFilter = 'all';

const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
dateDisplay.innerText = new Date().toLocaleDateString('pl-PL', options);


function saveTasks() {
    localStorage.setItem('my_planner_tasks', JSON.stringify(tasks));
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = new Task(Date.now(), text);
    tasks.push(newTask);
    
    taskInput.value = '';
    saveTasks();
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    render();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        render();
    }
}

function render() {
    taskList.innerHTML = '';
    
    let filteredTasks = tasks;
    if (currentFilter === 'active') filteredTasks = tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') filteredTasks = tasks.filter(t => t.completed);

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button class="btn-action btn-check" onclick="toggleTask(${task.id})">✔</button>
                <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;
        taskList.appendChild(li);
    });

    const count = tasks.filter(t => !t.completed).length;
    itemsLeft.innerText = `Pozostało zadań: ${count}`;
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        
        currentFilter = btn.getAttribute('data-filter');
        render();
    });
});

render();