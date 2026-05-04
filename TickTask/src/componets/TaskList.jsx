import React from 'react';

export default function TaskList({ tasks, updateTask, deleteTask }) {

  // Toggle complete status
  const toggleComplete = (index) => {
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed
    };
    updateTask(updatedTask, index);
  };

  // If no tasks
  if (tasks.length === 0) {
    return <p style={{ textAlign: "center" }}>No tasks available</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li 
          key={index} 
          className={task.completed ? "completed" : ""}
        >
          
          {/* LEFT SIDE (Task Info) */}
          <div className="task-info">
            <span>
              {task.text}</span>
              <small> ({task.priority}, {task.category})</small>
          </div>

          {/* RIGHT SIDE (Buttons) */}
          <div>
            <button 
              onClick={() => toggleComplete(index)}
            >
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button 
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              Delete
            </button>
          </div>

        </li>
      ))}
    </ul>
  );
}