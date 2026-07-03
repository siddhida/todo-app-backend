const mongoose = require('mongoose');
const Task = require('../models/Task');

// Get all active tasks
exports.getAllTasks = async () => {
    return await Task.find({ isDeleted: false });
};

// Create a new task (default status = 'yet to finalize')
exports.createNewTask = async (title, description) => {
    const task = new Task({ title, description, status: 'yet to finalize' });
    return await task.save();
};

// Update task title or status
exports.updateTaskById = async (id, data) => {
    return await Task.findByIdAndUpdate(id, data, { new: true });
};

// Soft delete (mark as deleted)
exports.softDeleteTaskById = async (id) => {
    return await Task.findByIdAndUpdate(id, { isDeleted: true });
};

exports.updateTaskStatus = async (id, status) => {
     if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error('Invalid task id');
  }

  const existingTask = await Task.findById(id);
  console.log('Existing task:', existingTask);

  if (!existingTask) {
    throw new Error('Task not found');
  }

  if (existingTask.status === status) {
    throw new Error('Task status is already updated');
  }

  existingTask.status = status;
  await existingTask.save();

  return existingTask;
//       try {
//     // const { id } = req.params;
//     // const { status } = req.body;

//     console.log('Received ID:', id);
//     console.log('Received status:', status);

//     // if (!mongoose.Types.ObjectId.isValid(id)) {
//     //   return res.status(400).json({ message: 'Invalid task id' });
//     // }

//     const existingTask = await Task.findById(id);

//     console.log('Existing task:', existingTask);

//     if (!existingTask) {
//       return res.status(404).json({ message: 'Task not found' });
//     }

//     if (existingTask.status === status) {
//       return res.status(400).json({ message: 'Task status is already updated' });
//     }

//     const task = await Task.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true }
//     );

//     console.log('Updated task:', task);

//     if (!task) {
//       return res.status(404).json({ message: 'Task not found' });
//     }

//     res.status(200).json(task);
//   } catch (error) {
//     return({message: error.message});
//     // res.status(500).json({ message: error.message });
//   }
}