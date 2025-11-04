# ToDo App with Redux

A React application for managing tasks using Redux for state management.

## Features

- **Add Tasks**: Create new todo items with descriptions
- **Edit Tasks**: Double-click on any task to edit its description
- **Toggle Completion**: Mark tasks as done/undone using checkboxes
- **Delete Tasks**: Remove tasks you no longer need
- **Filter Tasks**: View all tasks, only completed ones, or only pending ones
- **Task Statistics**: See total, completed, and pending task counts

## Components

- **AddTask**: Form component for adding new tasks
- **TaskList**: Displays filtered list of tasks
- **Task**: Individual task item with edit/delete functionality
- **Filter**: Controls for filtering and viewing task statistics

## Task Structure

Each task has the following attributes:
- `id`: Unique identifier
- `description`: Task description text
- `isDone`: Boolean indicating completion status

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the app

## Usage

- Type in the input field and click "Add Task" or press Enter to create a new task
- Click the checkbox to mark tasks as complete/incomplete
- Double-click on task text to edit it
- Use the filter buttons to view different subsets of tasks
- Click "Delete" to remove tasks

## Redux State Management

The app uses Redux Toolkit for state management with the following actions:
- `addTask`: Add a new task
- `toggleTask`: Toggle task completion status
- `editTask`: Update task description
- `deleteTask`: Remove a task
- `setFilter`: Change the current filter