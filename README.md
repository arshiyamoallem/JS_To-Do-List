# To Do List

A browser-based To Do List app built with HTML, CSS, and JavaScript that lets you add, complete, delete, and rearrange tasks, with data persisted via localStorage.

## Features

- Add new tasks via input field
- Mark tasks as complete with a strikethrough effect
- Delete individual tasks
- Drag and drop to reorder tasks
- Tasks saved to localStorage so they persist after page refresh

## Files

- `index.html` — app layout and structure
- `style.css` — styling and gradient background
- `script.js` — task logic, localStorage, and drag and drop

## How to Use

1. Open `index.html` in your browser
2. Type a task in the input field and click "Add Task"
3. Click a task to mark it as complete
4. Click "Delete" to remove a task
5. Drag and drop tasks to reorder them

## How to Run

No installation needed — just open `index.html` directly in any modern browser.

## What I Learned

- Dynamically creating and removing DOM elements
- Using localStorage to persist data across page refreshes
- JSON.stringify and JSON.parse to store arrays as strings
- The HTML Drag and Drop API
- Using classList.toggle() to apply and remove CSS classes

## Possible Improvements

- Add task categories or tags
- Add due dates
- Add a task counter showing remaining tasks
- Add a "Clear All" button
- Add task editing