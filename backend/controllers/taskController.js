import Task from "../models/Task.js";
import Project from "../models/Project.js";

export const createTask = async (req, res) => {
  const { title, description, status, assignee, dueDate, project } = req.body;
  try {
    const proj = await Project.findById(project);
    if (!proj) return res.status(404).json({ message: "Project not found" });
    if (!proj.members.includes(req.user._id))
      return res.status(403).json({ message: "Access denied" });

    const task = new Task({
      title,
      description,
      status,
      assignee,
      dueDate,
      project,
    });
    await task.save();

    const populated = await Task.findById(task._id).populate(
      "assignee",
      "name email"
    );

    const io = req.app.get("io");
    if (io) io.to(`project_${project}`).emit("taskCreated", populated);

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const proj = await Project.findById(task.project);
    if (!proj.members.includes(req.user._id))
      return res.status(403).json({ message: "Access denied" });

    Object.assign(task, req.body);
    await task.save();

    const populated = await Task.findById(task._id).populate(
      "assignee",
      "name email"
    );

    const io = req.app.get("io");
    if (io) io.to(`project_${task.project}`).emit("taskUpdated", populated);

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    const proj = await Project.findById(task.project);
    if (!proj.members.includes(req.user._id))
      return res.status(403).json({ message: "Access denied" });

    await task.deleteOne();

    const io = req.app.get("io");
    if (io)
      io.to(`project_${task.project}`).emit("taskDeleted", {
        id: req.params.id,
      });

    res.json({ message: "Task removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getTasksByProject = async (req, res) => {
  try {
    const proj = await Project.findById(req.params.projectId);
    if (!proj) return res.status(404).json({ message: "Project not found" });
    if (!proj.members.includes(req.user._id))
      return res.status(403).json({ message: "Access denied" });

    const tasks = await Task.find({ project: req.params.projectId }).populate(
      "assignee",
      "name email"
    );
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
