const Task = require('../models/taskModel');

const calculateStatus = (subtasks) => {
    const total = subtasks.length;

    const completed = subtasks.filter(
        (subtask) => subtask.completed
    ).length;

    if (total === 0 || completed === 0) {
        return "To Do";
    }
    else if (completed === total) {
        return "Done";
    }
    else {
        return "In Progress";
    }
};

const createTask = async (req, res) => {
    try {
        const task = await Task.create({
            ...req.body,
            user: req.user.id
        });
        res.status(201).json({
            success: true,
            data: task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user.id });
        const updatedTasks = tasks.map((task) => {
            return {
                ...task.toObject(),
                status: calculateStatus(task.subtasks)
            };
        });

        res.status(200).json({
            success: true,
            data: updatedTasks
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const updatedTask = {
            ...task.toObject(),
            status: calculateStatus(task.subtasks)
        };

        res.status(200).json({
            success: true,
            data: updatedTask
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const { title, description, subtasks } = req.body;

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { title, description, subtasks },
            { new: true, runValidators: true }
        );
        
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateSubtask = async (req, res) => {
    try {
        const { taskId, subtaskId } = req.params;
        const { completed } = req.body;

        console.log("Updating subtask...");

        const task = await Task.findOneAndUpdate(
            {
                _id: taskId,
                "subtasks._id": subtaskId,
                user: req.user.id
            },
            { $set: { "subtasks.$.completed": completed } },
            { returnDocument: 'after' }
        );

        console.log("Update query completed");

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task or subtask not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    updateSubtask,
    deleteTask
};