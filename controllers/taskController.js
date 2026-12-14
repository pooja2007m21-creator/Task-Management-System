const Task = require('../models/taskModel');
const { STATUSES, PRIORITIES, CATEGORIES } = Task;

const ALLOWED_FIELDS = ['title', 'description', 'status', 'priority', 'category', 'dueDate'];

const pick = (body) =>
  ALLOWED_FIELDS.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const SORT_OPTIONS = {
  latest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  dueDate: { dueDate: 1 },
  dueDateDesc: { dueDate: -1 },
};

// POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const data = pick(req.body);
    if (!data.title || !String(data.title).trim()) {
      res.status(400);
      throw new Error('Title is required');
    }
    const task = await Task.create(data);
    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks?status=&priority=&category=&search=&sort=&overdue=&page=&limit=
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, category, search, sort, overdue } = req.query;
    const filter = {};

    if (status) {
      if (!STATUSES.includes(status)) {
        res.status(400);
        throw new Error(`Invalid status filter. Use: ${STATUSES.join(', ')}`);
      }
      filter.status = status;
    }
    if (priority) {
      if (!PRIORITIES.includes(priority)) {
        res.status(400);
        throw new Error(`Invalid priority filter. Use: ${PRIORITIES.join(', ')}`);
      }
      filter.priority = priority;
    }
    if (category) {
      if (!CATEGORIES.includes(category)) {
        res.status(400);
        throw new Error(`Invalid category filter. Use: ${CATEGORIES.join(', ')}`);
      }
      filter.category = category;
    }
    if (search) {
      filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (overdue === 'true') {
      filter.dueDate = { $lt: new Date() };
      if (!filter.status) filter.status = { $ne: 'Completed' }; // overdue = past due and not completed
    }

    let sortBy = SORT_OPTIONS.latest;
    if (sort) {
      if (!SORT_OPTIONS[sort]) {
        res.status(400);
        throw new Error(`Invalid sort option. Use: ${Object.keys(SORT_OPTIONS).join(', ')}`);
      }
      sortBy = SORT_OPTIONS[sort];
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 100;
    if (page < 1 || limit < 1 || limit > 100) {
      res.status(400);
      throw new Error('page must be >= 1 and limit must be between 1 and 100');
    }

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort(sortBy).skip((page - 1) * limit).limit(limit),
      Task.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: tasks.length ? 'Tasks retrieved successfully' : 'No tasks found',
      count: tasks.length,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/stats
const getTaskStats = async (req, res, next) => {
  try {
    const result = await Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const counts = Object.fromEntries(result.map((r) => [r._id, r.count]));
    const pending = counts['Pending'] || 0;
    const inProgress = counts['In Progress'] || 0;
    const completed = counts['Completed'] || 0;

    res.status(200).json({
      success: true,
      message: 'Task summary retrieved successfully',
      data: { total: pending + inProgress + completed, pending, inProgress, completed },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/tasks/:id
const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task retrieved successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const updates = pick(req.body);
    if (Object.keys(updates).length === 0) {
      res.status(400);
      throw new Error('Provide at least one valid field to update');
    }
    if (updates.title !== undefined && !String(updates.title).trim()) {
      res.status(400);
      throw new Error('Title cannot be empty');
    }
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task updated successfully', data: task });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ success: true, message: 'Task deleted successfully', data: task });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskStats, getTaskById, updateTask, deleteTask };
