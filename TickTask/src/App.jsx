import React, { useEffect, useState } from 'react'
import Taskform from './componets/Taskform'
import TaskList from './componets/TaskList'
import ProgessTracker from './componets/ProgessTracker'

export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  }

  const updateTask = (updatedTask, index) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  const clearTasks = () => {
    setTasks([]);
  }

  return (
    <div className="container"> {/* 👈 ADDED THIS */}
      <h1>TickTask</h1>
      <p><i>Your friendly Task Manager</i></p>

      <Taskform addTask={addTask} />

      <TaskList 
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgessTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button onClick={clearTasks} className='clear-btn'>
          Clear All Tasks
        </button>
      )}
    </div>
  )
}