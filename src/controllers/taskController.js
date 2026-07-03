const taskService = require('../services/taskService');

// Get all tasks
exports.getTasks = async (req, res) => {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
};

// Create task
exports.createTask = async (req, res) => {
    const newTask = await taskService.createNewTask(req.body.title, req.body.description);
    res.json(newTask);
};

// Update task
exports.updateTask = async (req, res) => {
    const updated = await taskService.updateTaskById(req.params.id, req.body);
    res.json(updated);
};

// Soft delete
exports.softDeleteTask = async (req, res) => {
    await taskService.softDeleteTaskById(req.params.id);
    res.json({ message: "Task soft deleted successfully" });
};

// ✅ Update task status (for drag and drop)
exports.updateTaskStatus = async (req, res) => {
    try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedTask = await taskService.updateTaskStatus(id, status);

    return res.status(200).json(updatedTask);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
// module.exports = { getTasks, createTask, updateTaskStatus, deleteTask };

