import React from 'react';

function Task({ task, index, onInputChange }) {
  return (
    <div>
      <div>
        <input
          type="text"
          value={task.name} // Bind the input value to the task's name
          onChange={(e) => onInputChange(index, 'name', e.target.value)} // Update the task name
        />
      </div>
      <div>
        <input
          type="text"
          value={task.description} // Bind the input value to the task's description
          onChange={(e) => onInputChange(index, 'description', e.target.value)} // Update the task description
        />
      </div>
      <p>Status: {task.completed ? 'Completed' : 'Incomplete'}</p>
    </div>
  );
}

export default Task;
