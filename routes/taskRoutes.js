const express = require('express');
const {
  createTask,
  getTasks,
  getTaskStats,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const validateId = require('../middleware/validateId');

const router = express.Router();

router.route('/').post(createTask).get(getTasks);

// Must be declared before '/:id' so "stats" is not treated as an ID
router.get('/stats', getTaskStats);

router.route('/:id').get(validateId, getTaskById).patch(validateId, updateTask).delete(validateId, deleteTask);

module.exports = router;
