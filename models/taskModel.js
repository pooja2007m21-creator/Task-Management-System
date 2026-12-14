const mongoose = require('mongoose');

const STATUSES = ['Pending', 'In Progress', 'Completed'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const CATEGORIES = ['Personal', 'Work', 'Study', 'Other'];

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') },
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: 'Priority must be one of: ' + PRIORITIES.join(', ') },
      default: 'Medium',
    },
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
      default: 'Other',
    },
    dueDate: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true } // createdAt, updatedAt
);

taskSchema.index({ title: 'text' });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
module.exports.STATUSES = STATUSES;
module.exports.PRIORITIES = PRIORITIES;
module.exports.CATEGORIES = CATEGORIES;
