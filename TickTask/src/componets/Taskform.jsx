import React, { useState } from 'react'


export default function Taskform({addTask}) {
    const[task, setTask] = useState('');
    const[priority, setPriority] = useState('medium');
    const[category, setCategory] = useState('general');


    const handlesubmit = (e) => {
        e.preventDefault(); //refresh
        addTask({text: task, priority, category, completed: false});
        //Reset
        setTask('');
        setPriority('medium');
        setCategory('general');
    }


  return (
    <form onSubmit={handlesubmit} className='task-form'>
        <div id='inp'>
            <input type='text' placeholder='Enter the task' onChange={(e) => setTask(e.target.value)} value={task}/>
            <button type='submit'>Add Task</button>
            {/*<h2>{task} {priority} {category}</h2> */}
        </div>


        <div id='btns '>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="high">high</option>
                <option value="medium">medium</option>
                <option value="low">low</option>
            </select>


            <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="general">General</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
            </select>
        </div>
    </form>
  )
}