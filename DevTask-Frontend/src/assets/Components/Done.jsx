import { useEffect, useState } from 'react';
import { getTasks ,deleteTask} from '../../api/taskAPI';
import { useSelector, useDispatch } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import './Done.css'
const Done = () => {
    const tasks = useSelector((state) => state.tasks.tasks);
    const dispatch = useDispatch();
useEffect(() => {
    const fetchTasks = async () => {
        const data = await getTasks();
            dispatch(setTasks(data.data));
        };
        fetchTasks();
    }, []);
    const handleDeleteTask = async (taskId) => {
        await deleteTask(taskId);
        const data = await getTasks();
        dispatch(setTasks(data.data));
    };
    const doneTasks = tasks.filter(
        (task) => task.status === "Done"
    );
  return (
    <div className='main-d'>
      <div className="titlespace-d">
        <h1 className='typing-text-d'>Look how far you've come</h1>
        <p className='para-d'>A little celebration of completed work</p>
      </div>
      <div className="Task-Window"> 
        <div className="tasks">
    {doneTasks.map((task) => (
        <div className="task" key={task._id}>
            <div className="task-header">
                <h3>{task.title}</h3>
                <span className="task-status">{task.status}</span>
            </div>

            <p className="task-desc">{task.description}</p>

            <div className="subtasks">
                <h4>Subtasks</h4>

                {task.subtasks.map((subtask) => (
                    <label key={subtask._id}>
                        <input
                            type="checkbox"
                            checked={true}
                            disabled
                        />
                        {subtask.title}
                    </label>
                ))}
            </div>

            <div className="task-footer">
                <button className="delete-btn"
                    onClick={()=>handleDeleteTask(task._id)}
                >Delete</button>
            </div>
        </div>
    ))}
</div>
      </div>
    </div>
  )
}

export default Done
