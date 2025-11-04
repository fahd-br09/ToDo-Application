import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../store/todoSlice';

const Filter = () => {
  const { filter, tasks } = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.isDone).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="filter-section">
      <div className="task-stats">
        <span>Total: {totalTasks}</span>
        <span>Completed: {completedTasks}</span>
        <span>Pending: {pendingTasks}</span>
      </div>
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => handleFilterChange('all')}
        >
          All
        </button>
        <button 
          className={filter === 'notDone' ? 'active' : ''}
          onClick={() => handleFilterChange('notDone')}
        >
          Pending
        </button>
        <button 
          className={filter === 'done' ? 'active' : ''}
          onClick={() => handleFilterChange('done')}
        >
          Completed
        </button>
      </div>
    </div>
  );
};

export default Filter;