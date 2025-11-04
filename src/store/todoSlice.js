import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    tasks: [],
    filter: 'all', // 'all', 'done', 'notDone'
    nextId: 1
  },
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: state.nextId,
        description: action.payload,
        isDone: false
      };
      state.tasks.push(newTask);
      state.nextId += 1;
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find(task => task.id === id);
      if (task) {
        task.description = description;
      }
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = todoSlice.actions;
export default todoSlice.reducer;