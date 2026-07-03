const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    status: { 
        type: String, 
        enum: ['yet to finalize', 'blocked due to dependencies', 'todo', 'in-progress', 'partially completed', 'completed'],
        default: 'yet to finalize' 
    },
    isDeleted: { type: Boolean, default: false } // For "Soft Delete"
}, { timestamps: true, collection: 'myApp' });

module.exports = mongoose.model('Task', TaskSchema);
