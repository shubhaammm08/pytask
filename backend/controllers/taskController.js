const Task = require('../models/Task');
const User = require('../models/User');
const AppError = require('../utils/errorHandler');

// @desc Get all tasks (admin) or user tasks
// @route GET /api/v1/tasks
// @access Private
exports.getTasks = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    let query = {};

    // Non-admin users can only see their own tasks
    if (req.user.role !== 'admin') {
      query.userId = req.user.id;
    }

    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    const skip = (pageNum - 1) * limitNum;

    const tasks = await Task.find(query)
      .populate('userId', 'name email')
      .skip(skip)
      .limit(limitNum)
      .sort({ createdAt: -1 });

    const total = await Task.countDocuments(query);

    res.status(200).json({
      success: true,
      count: tasks.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Get single task
// @route GET /api/v1/tasks/:id
// @access Private
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate('userId', 'name email');

    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Check if user is task owner or admin
    if (task.userId._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to access this task', 403));
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Create task
// @route POST /api/v1/tasks
// @access Private
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return next(new AppError('Please provide a task title', 400));
    }

    const task = await Task.create({
      title,
      description,
      status,
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Update task
// @route PUT /api/v1/tasks/:id
// @access Private
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Check if user is task owner or admin
    if (task.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to update this task', 403));
    }

    const { title, description, status } = req.body;

    task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc Delete task
// @route DELETE /api/v1/tasks/:id
// @access Private
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return next(new AppError('Task not found', 404));
    }

    // Check if user is task owner or admin
    if (task.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to delete this task', 403));
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
