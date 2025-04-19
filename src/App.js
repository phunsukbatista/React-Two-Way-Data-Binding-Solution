import React, { useState } from 'react';
import Task from './Task';

function App() {
  // State to store the list of tasks
  const [tasks, setTasks] = useState([
    { name: 'Task 1', description: 'This is the first task', completed: false },
    { name: 'Task 2', description: 'This is the second task', completed: false },
    { name: 'Task 3', description: 'This is the third task', completed: true }
  ]);

  // Method to handle changes in task name or description
  const handleInputChange = (index, field, value) => {
    // Update the task's name or description based on the field
    const updatedTasks = tasks.map((task, idx) => {
      if (idx === index) {
        return { ...task, [field]: value }; // Update the specific field (name or description)
      }
      return task;
    });
    setTasks(updatedTasks); // Update the state with the new task list
  };

  return (
    <div>
      <h1>Task List</h1>
      {tasks.map((task, index) => (
        <Task
          key={index}
          task={task}
          index={index}
          onInputChange={handleInputChange} // Pass down the input change handler
        />
      ))}
    </div>
  );
}

export default App;
