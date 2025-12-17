import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import {
  createWorkspace,
  getWorkspace,
  addMember,
  getMyWorkspaces,
} from "../controllers/workspaceController.js";
import { validateWorkspaceInput } from "../middleware/validationMiddleware.js";

const router = Router();

router.post("/", auth, validateWorkspaceInput, createWorkspace);
router.get("/mine", auth, getMyWorkspaces);
router.get("/:id", auth, getWorkspace);
router.post("/:id/members", auth, addMember);

export default router;
