const mongoose = require('mongoose');

// Rejects malformed ObjectIds before they reach the database
const validateId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    return next(new Error('Invalid task ID format'));
  }
  next();
};

module.exports = validateId;
