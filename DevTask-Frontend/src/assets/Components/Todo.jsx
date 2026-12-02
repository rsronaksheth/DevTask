import { useEffect, useState } from 'react';
import { getTasks,deleteTask,updateSubtask} from '../../api/taskAPI';
import { useSelector, useDispatch } from 'react-redux';
import { setTasks } from '../../redux/taskSlice';
import './Todo.css'
const Todo = () => {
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
    const handleSubtaskChange = async (taskId, subtaskId, completed) => {
        await updateSubtask(taskId, subtaskId, completed);
        const data = await getTasks();
        dispatch(setTasks(data.data));
    };
    const todoTasks = tasks.filter(
        (task) => task.status === "To Do"
    );
  return (
    <div className='main-td'>
      <div className="titlespace-td">
        <h1 className='typing-text-td'>Every great journey starts with a plan</h1>
        <p className='para'>Your next achievement is waiting</p>
      </div>
      <div className="Task-Window"> 
        <div className="tasks">
    {todoTasks.map((task) => (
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

export default Todo
