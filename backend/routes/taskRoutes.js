import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getTaskLogs,
  getTaskDetails,
} from "../controllers/taskController.js";

const router = Router();

router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.get("/:id", auth, getTaskDetails);

router.patch("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);
router.get("/:id/logs", auth, getTaskLogs);

export default router;
