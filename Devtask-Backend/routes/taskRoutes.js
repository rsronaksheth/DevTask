const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();
router.use(authMiddleware);

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    updateSubtask,
    deleteTask
} = require('../controllers/taskController');


router.post('/', createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.patch('/:taskId/subtasks/:subtaskId', updateSubtask);
router.delete('/:id', deleteTask);

module.exports = router;