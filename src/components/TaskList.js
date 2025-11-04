import React from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const TaskList = () => {
  const { tasks, filter } = useSelector(state => state.todos);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true; // 'all'
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        {filter === 'all' ? 'No tasks yet. Add one above!' : 
         filter === 'done' ? 'No completed tasks.' : 
         'No pending tasks.'}
      </div>
    );
  }

  return (
    <div className="task-list">
      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;