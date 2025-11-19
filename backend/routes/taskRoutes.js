import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// ➤ Create Task (only for logged-in user)
router.post("/", auth, async (req, res) => {
  try {
    const task = await Task.create({
      text: req.body.text,
      userId: req.user.id, // associate task with user
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Get ALL tasks of logged-in user
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { userId: req.user.id }, // filter by user
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Delete Task (only if belongs to the user)
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Task.destroy({
      where: {
        id: req.params.id,
        userId: req.user.id, // ensure user owns it
      },
    });

    if (!deleted) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➤ Toggle Task (only if belongs to the user)
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id, // ensure task belongs to logged-in user
      },
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
