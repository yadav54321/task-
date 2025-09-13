import Project from "../models/Project.js";

export const createProject = async (req, res) => {
  const { title, description } = req.body;
  try {
    const project = new Project({
      title,
      description,
      owner: req.user._id,
      members: [req.user._id],
    });
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user._id }).populate(
      "owner",
      "name email"
    );
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate(
      "members",
      "name email"
    );
    if (!project) return res.status(404).json({ message: "Not found" });

    if (!project.members.some((m) => m._id.equals(req.user._id)))
      return res.status(403).json({ message: "Access denied" });

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
