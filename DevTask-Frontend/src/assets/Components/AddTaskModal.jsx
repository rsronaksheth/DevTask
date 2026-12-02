import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import { createTask, getTasks } from '../../api/taskAPI';
import './AddTaskModal.css'

const AddTaskModal = ({onClose}) => {
    const dispatch = useDispatch();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [subtasks, setSubtasks] = useState([]);
    const addSubtask = () => {
        setSubtasks([...subtasks, '']);
    };
    const handleSubtaskChange = (index, value) => {
        const updatedSubtasks = [...subtasks];
        updatedSubtasks[index] = value;
        setSubtasks(updatedSubtasks);
    };
    const handleCreateTask = async () => {
        const taskData = {
            title,
            description,
            subtasks: subtasks
                .filter((subtask) => subtask.trim() !== '')
                .map((subtask) => ({
                    title: subtask,
                    completed: false
                }))
        };
        await createTask(taskData);
        const data = await getTasks();
        dispatch(setTasks(data.data));
        onClose();
    };
  return (
    <div className="modal-overlay">
        <div className="modal-box">

            <div className="modal-header">
                <h2>Create New Task</h2>
                <button onClick={onClose}>✕</button>
            </div>
            <div className="modal-body">

                <label>Task Title</label>
                <input 
                    type="text" 
                    placeholder="Enter task title..." 
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                />

                <label>Description</label>
                <textarea 
                    placeholder="Describe your task..." 
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)}
                />

                <label>Subtasks</label>
                {
                    subtasks.map((subtask,index) => (
                        <input
                            key={index}
                            type="text"
                            placeholder={`Subtask ${index + 1}`}
                            value={subtask}
                            onChange={(e) => handleSubtaskChange(index,e.target.value)}
                        />
                    ))
                }
                <button onClick={addSubtask}>Add Subtask</button>
            </div>
            <div className="modal-footer">
                <button onClick={onClose}>Cancel</button>
                <button
                    onClick={handleCreateTask}
                >Create Task</button>
            </div>

        </div>
    </div>
  )
}

export default AddTaskModal