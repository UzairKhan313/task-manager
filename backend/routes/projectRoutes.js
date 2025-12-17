import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import {
  createProject,
  getMyProjects,
  getProjectDetails,
  getProjects,
} from "../controllers/projectController.js";

const router = Router();

router.post("/", auth, createProject);
router.get("/", auth, getProjects);
router.get("/mine", auth, getMyProjects);
router.get("/:id", auth, getProjectDetails);

export default router;
