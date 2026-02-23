// Select DOM elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const clearBtn = document.getElementById('clearBtn');

// Task array to hold the state
let tasks = [];

// Event Listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
clearBtn.addEventListener('click', clearAll);

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText !== '') {
        // Create task object
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        
        // Add to array
        tasks.push(task);
        
        // Clear input
        taskInput.value = '';
        
        // Render updated list
        renderTasks();
    } else {
        alert('Please enter a task!');
    }
}

// Function to toggle task completion
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    renderTasks();
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Function to clear all tasks
function clearAll() {
    if (tasks.length === 0) return;
    
    if (confirm('Are you sure you want to clear all tasks?')) {
        tasks = [];
        renderTasks();
    }
}

// Function to render tasks to the DOM
function renderTasks() {
    // Clear current list
    taskList.innerHTML = '';
    
    // Create new list items
    tasks.forEach(task => {
        const li = document.createElement('li');
        if (task.completed) {
            li.classList.add('completed');
        }
        
        // Task text container (clickable to toggle)
        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;
        textSpan.style.cursor = 'pointer';
        textSpan.addEventListener('click', () => toggleTask(task.id));
        
        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering toggleTask
            deleteTask(task.id);
        });
        
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
    
    // Update count
    taskCount.textContent = tasks.length;
}

// Initialize with some example data
tasks.push({ id: 1, text: 'Learn JavaScript basics', completed: true });
tasks.push({ id: 2, text: 'Build a sample project', completed: false });
tasks.push({ id: 3, text: 'Master DOM manipulation', completed: false });
renderTasks();
