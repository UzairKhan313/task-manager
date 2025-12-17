import { body, validationResult, param } from "express-validator";

import { BadRequestError, UnauthorizedError } from "../errors/CustomError.js";
import { prisma } from "../config/db.js";

const withValidationErrors = (validateValues) => {
  return [
    validateValues,
    (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((error) => error.msg);
        if (errorMessages[0].startsWith("no ")) {
          throw new NotFoundError(errorMessages);
        }
        if (errorMessages[0].startsWith("not authorized")) {
          throw new UnauthorizedError("not authorized to access this route");
        }
        throw new BadRequestError(errorMessages);
      }

      next();
    },
  ];
};

// Validating parameter coming in request
export const validateIdParam = withValidationErrors([
  param("id").custom(async (value, { req }) => {
    const isValidId = mongoose.Types.ObjectId.isValid(value);
    if (!isValidId) throw new BadRequestError("invalid MongoDB id");
    const job = await Job.findById(value);
    if (!job) throw new NotFoundError(`no job with id : ${value}`);
    const isAdmin = req.user.role === "admin";
    const isOwner = job.createdBy.toString() === req.user.userId;
    if (!isAdmin && !isOwner)
      throw new UnauthorizedError("Not authorized to access the route.");
  }),
]);

// Validating Registration coming in request
export const validateUserRegisterInput = withValidationErrors([
  body("name").notEmpty().withMessage("name is required"),
  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .custom(async (email) => {
      const user = await prisma.user.findUnique({ where: { email } });
      if (user) {
        throw new BadRequestError("email already exists");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters long"),
]);

// Validating login inputs coming in request
export const validateLoginInput = withValidationErrors([
  body("email")
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format"),
  body("password").notEmpty().withMessage("password is required"),
]);

// Validating Workspace  inputs coming in request
export const validateWorkspaceInput = withValidationErrors([
  body("name").notEmpty().withMessage("name is required"),
]);

// Validating  Project input coming in request
export const validateProjectInput = withValidationErrors([
  body("name").notEmpty().withMessage("Project name is required"),
  body("description").notEmpty().withMessage("Project Description is required"),
]);

// Validating  The Task input coming in request
export const validateTaskInput = withValidationErrors([
  body("title")
    .notEmpty()
    .withMessage("Task title is required")
    .isLength({ min: 3 })
    .withMessage("Task title must be at least 3 characters"),

  body("description")
    .optional()
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters"),

  body("status")
    .notEmpty()
    .withMessage("Task status is required")
    .isIn(["TODO", "IN_PROGRESS", "DONE"])
    .withMessage("Invalid task status"),

  body("priority")
    .notEmpty()
    .withMessage("Task priority is required")
    .isIn(["LOW", "MEDIUM", "HIGH"])
    .withMessage("Invalid task priority"),

  body("projectId").notEmpty().withMessage("Project ID is required"),

  body("assignedTo")
    .optional()
    .isUUID()
    .withMessage("Assigned user must be a valid UUID"),

  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid date")
    .custom((value) => {
      const dueDate = new Date(value);
      const now = new Date();

      if (dueDate <= now) {
        throw new Error("Due date must be in the future");
      }
      return true;
    }),
]);

// Validating the Update Task Input.
export const validateUpdateTaskInput = withValidationErrors([
  body("title")
    .optional()
    .isLength({ min: 3 })
    .withMessage("Task title must be at least 3 characters"),

  body("description")
    .optional()
    .isLength({ min: 5 })
    .withMessage("Description must be at least 5 characters"),

  body("status")
    .optional()
    .isIn(["TODO", "IN_PROGRESS", "DONE"])
    .withMessage("Invalid task status"),

  body("priority")
    .optional()
    .isIn(["LOW", "MEDIUM", "HIGH"])
    .withMessage("Invalid task priority"),

  body("assignedTo")
    .optional({ nullable: true })
    .isUUID()
    .withMessage("Assigned user must be a valid UUID"),

  body("dueDate")
    .optional({ nullable: true })
    .isISO8601()
    .withMessage("Due date must be a valid date")
    .custom((value) => {
      const dueDate = new Date(value);
      if (dueDate <= new Date()) {
        throw new Error("Due date must be in the future");
      }
      return true;
    }),
]);
