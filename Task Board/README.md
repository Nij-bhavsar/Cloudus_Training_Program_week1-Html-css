# Task Board

A simple, clean web app to keep track of your tasks. Add tasks, give them a priority, tick them off when they're done, and see a live summary of your progress.

## What the app does

- **Add a task:** type a task name, pick a priority (Low, Medium or High) and click **Add**.
- **Mark tasks as completed:** tick the checkbox next to a task when you finish it.
- **Delete a task:** click the red **Delete** button in that task's row.
- **Reset the form:** click **Reset** to clear the task name and priority fields.
- **Task Summary:** three cards at the top show your **Total Tasks**, **Completed** tasks and **High Priority** tasks. They update as you make changes.

## Requirements

You only need:

- A modern web browser (Chrome, Edge, Firefox or Safari)

Optional, only if you want to run it through a local server:

- [Python 3](https://www.python.org/downloads/) **or** [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/downloads) (only if you are cloning the project)

## Installation

1. **Get the project files.** Either clone the repository:

   ```bash
   git clone <your-repository-url>
   cd task-board
   ```

   or download the project as a ZIP file and extract it.

2. **Check the folder.** You should see something like this:

   ```
   task-board/
   ├── index.html
   ├── style.css
   ├── script.js
   └── README.md
   ```

   There are no packages to install, so no `npm install` is needed.

## Run it locally

### Option 1: Open the file directly (easiest)

Double-click `index.html`. It opens in your default browser and the app is ready to use.

### Option 2: Use a local server

Open a terminal in the project folder and run **one** of these:

**Python**

```bash
python -m http.server 8000
```

**Node.js**

```bash
npx serve
```

Then open `http://localhost:8000` in your browser. If you used `npx serve`, use the address it prints in the terminal.

### Option 3: VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

## How to use the app

1. Type your task in the **Task Name** box.
2. Choose a **Priority**: Low, Medium or High.
3. Click **Add**. Your task appears in the **Task List** table.
4. Tick the checkbox in the **Mark** column when the task is done.
5. Click **Delete** to remove a task you no longer need.
6. Check the **Task Summary** cards to see your progress.

## Troubleshooting

- **Nothing happens when I click Add:** make sure the Task Name box is not empty.
- **The page looks unstyled:** make sure `style.css` and `script.js` are in the same folder as `index.html`.
- **The page doesn't open from the terminal:** check that you ran the command inside the project folder and that the port (8000) isn't already in use.

## Built with

- HTML
- CSS
- JavaScript

## License

This project is free to use for learning and personal projects.
