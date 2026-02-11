const Task = require("../models/WorkItem");
const User = require("../models/User");

exports.getAll = async (req, res) => {
  try {
    const { role, id } = req.user;
    const { status, priority } = req.query;
    
    let query = {};

    if (role === "user") {
      query.userId = id;
    }
    // Admin sees all tasks

    // Применяем фильтры
    if (status) {
      query.status = status;
    }
    if (priority) {
      query.priority = Number(priority);
    }

    const tasks = await Task.find(query)
      .populate("category")
      .populate("userId", "username email");
    
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getUserTasks = async (req, res) => {
  try {
    const { id } = req.user;
    const tasks = await Task.find({ userId: id })
      .populate("category")
      .populate("userId", "username email");
    
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { title, description, status, priority, categoryId } = req.body;
    const { id } = req.user;

    if (!title || !description || !categoryId) {
      return res.status(400).json({ error: "Title, description, and category required" });
    }

    const task = await Task.create({
      title,
      description,
      status: status || "pending",
      priority: priority || 1,
      category: categoryId,
      userId: id
    });

    const populatedTask = await Task.findById(task._id)
      .populate("category")
      .populate("userId", "username email");

    return res.status(201).json(populatedTask);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { id: userId, role } = req.user;
    const { title, description, status, priority, categoryId } = req.body;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (role !== "admin" && task.userId.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.priority = priority !== undefined ? priority : task.priority;
    if (categoryId) task.category = categoryId;

    const updatedTask = await task.save();
    await updatedTask.populate("category");
    await updatedTask.populate("userId", "username email");

    return res.json(updatedTask);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { id: userId, role } = req.user;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (role !== "admin" && task.userId.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    await Task.findByIdAndDelete(taskId);
    return res.json({ message: "Task deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id: taskId } = req.params;
    const { id: userId, role } = req.user;
    const { status } = req.body;

    if (!["pending", "in_progress", "completed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    if (role !== "admin" && task.userId.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    task.status = status;
    const updatedTask = await task.save();
    await updatedTask.populate("category");
    await updatedTask.populate("userId", "username email");

    return res.json(updatedTask);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
