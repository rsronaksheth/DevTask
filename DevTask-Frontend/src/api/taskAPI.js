import API from './api';

export const getTasks = async () => {
    const response = await API.get('/tasks');
    return response.data;
};

export const updateSubtask = async (taskId, subtaskId, completed) => {
    const response = await API.patch(
        `/tasks/${taskId}/subtasks/${subtaskId}`,
        { completed }
    );

    return response.data;
};

export const deleteTask = async (taskId) => {
    const response = await API.delete(`/tasks/${taskId}`);
    return response.data;
};

export const createTask = async (taskData) => {
    const response = await API.post('/tasks', taskData);
    return response.data;
};