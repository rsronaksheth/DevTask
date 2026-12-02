import { useEffect, useState } from 'react';
import { getTasks ,updateSubtask,deleteTask} from '../../api/taskAPI'
import { useSelector, useDispatch } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import './Improgress.css'
const Inprogress = () => {
    const tasks = useSelector((state) => state.tasks.tasks);
    const dispatch = useDispatch();
    useEffect(() => {
        const fetchTasks = async () => {
            const data = await getTasks();
            dispatch(setTasks(data.data));
        };
        fetchTasks();
    }, []);
    const handleSubtaskChange = async (taskId, subtaskId, completed) => {
        await updateSubtask(taskId, subtaskId, completed);
        const data = await getTasks();
        dispatch(setTasks(data.data));
    };
    const handleDeleteTask = async (taskId) => {
        await deleteTask(taskId);
        const data = await getTasks();
        dispatch(setTasks(data.data));
    };
    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    );
  return (
    <div className='main-inp'>
      <div className="titlespace">
            <h1 className="typing-text">
                What's on your mind today?
            </h1>
        </div>
      <div className="Task-Window"> 
        <div className="tasks">
    {inProgressTasks.map((task) => (
        <div className="task" key={task._id}>
            <div className="task-header">
                <h3>{task.title}</h3>
                <span className="task-status">{task.status}</span>
            </div>
            <p className="task-desc">
                {task.description}
            </p>
            <div className="subtasks">
                <h4>Subtasks</h4>
                {task.subtasks.map((subtask) => (
                        <label key={subtask._id}>
                            <input
                                type="checkbox"
                                checked={subtask.completed}
                                onChange={(e)=>handleSubtaskChange(
                                    task._id,
                                    subtask._id,
                                    e.target.checked
                                )}
                            />
                            {subtask.title}
                        </label>
                    ))}
                    </div>
                    <div className="task-footer">
                        <button className="delete-btn"
                            onClick={()=> handleDeleteTask(task._id)}
                        >Delete</button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Inprogress
