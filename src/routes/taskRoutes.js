const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// // GET all tasks
// router.get('/', taskController.getTasks);
// // CREATE a new task
// router.post('/', taskController.createTask);
// // UPDATE a task
// router.put('/:id', taskController.updateTask);
// // SOFT DELETE a task
// router.delete('/:id', taskController.softDeleteTask);

// router.get('/', taskController.getAllTasks);
// router.get('/:id', taskController.getTaskById);
router.get('/', taskController.getTasks);
router.post('/', taskController.createTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.softDeleteTask);
router.patch('/:id/status', taskController.updateTaskStatus);  
// router.patch('/:id', taskController.patchTask);
// router.delete('/:id', taskController.deleteTask);

module.exports = router;
