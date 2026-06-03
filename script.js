function addTask() {
    const input = document.getElementById("taskInput").value;
    if (input) {
        const taskList = document.getElementById("taskList");
        const li = document.createElement("li");
        li.textContent = input;

        // toggle complete on click
        li.onclick = function() {
            li.classList.toggle("complete");
            saveTasks();
        };

        // delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = function(e) {
            e.stopPropagation();
            taskList.removeChild(li);
            saveTasks();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        document.getElementById("taskInput").value = "";
        saveTasks();

        li.draggable = true;

        li.addEventListener('dragstart', () => {
            li.classList.add('dragging');
        });

        li.addEventListener('dragend', () => {
            li.classList.remove('dragging');
        });
    }
}

function initDragAndDrop() {
    const taskList = document.getElementById('taskList');
    
    taskList.addEventListener('dragover', e => {
        e.preventDefault();
        const dragging = document.querySelector('.dragging');
        const afterElement = getDragAfterElement(taskList, e.clientY);
        if (afterElement == null) {
            taskList.appendChild(dragging);
        } else {
            taskList.insertBefore(dragging, afterElement);
        }
    });
}

function getDragAfterElement(container, y) {
    const elements = [...container.querySelectorAll('li:not(.dragging)')];
    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

initDragAndDrop();

function saveTasks() {
    const taskList = document.getElementById("taskList");
    const items = taskList.getElementsByTagName("li");
    const tasks = [];
    for (let i = 0; i < items.length; i++) {
        tasks.push(items[i].firstChild.textContent);
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(task => {
            document.getElementById("taskInput").value = task;
            addTask();
        });
    }
}

loadTasks();