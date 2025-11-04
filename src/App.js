import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import AddTask from './components/AddTask';
import Filter from './components/Filter';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <header className="app-header">
          <h1>ToDo App with Redux</h1>
        </header>
        
        <main className="app-main">
          <AddTask />
          <Filter />
          <TaskList />
        </main>
      </div>
    </Provider>
  );
}

export default App;