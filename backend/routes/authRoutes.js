import { Router } from "express";
import { login, register } from "../controllers/authController.js";
import {
  validateUserRegisterInput,
  validateLoginInput,
} from "../middleware/validationMiddleware.js";

const router = Router();

router.post("/register", validateUserRegisterInput, register);
router.post("/login", validateLoginInput, login);

export default router;
