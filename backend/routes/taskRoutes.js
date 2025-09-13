import { Router } from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createTask,
  updateTask,
  deleteTask,
  getTasksByProject,
} from "../controllers/taskController.js";

const router = Router();

router.post("/", authMiddleware, createTask);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);
router.get("/project/:projectId", authMiddleware, getTasksByProject);

export default router;
