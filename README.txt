DAYSYNC — REACT STATE MANAGEMENT PROJECT

Files:
- index.html: Browser entry point. Uses React 18 and Babel from public CDNs.
- App.jsx: Readable React component source code for the same task manager.
- styles.css: Responsive styling and light/dark theme.
- dashboard-screenshot2.png: Dashboard screenshot for the assignment.
- modal-screenshot.png: Create Task modal screenshot for the assignment.

HOW TO RUN:
1. Extract the ZIP folder.
2. Open the folder in VS Code.
3. Open index.html with Live Server (or serve the folder using a local web server).
4. Internet access is required because index.html loads React, ReactDOM and Babel from unpkg CDN.

STATE MANAGEMENT USED:
- useState stores tasks, modal visibility, form fields, search text, filter and theme.
- setTasks updates task data immutably.
- useMemo derives the visible, searched and filtered task list.
- Derived values calculate total, completed, pending and percentage progress.

FUNCTIONS:
Create task, edit task, delete task, mark complete/incomplete, search, filter, dark mode, and live progress statistics.

NOTE:
The starter tasks are sample data. The React app runs in the browser and lets you interact with the controls. Task data is held in React state for the current page session; it resets on refresh.
