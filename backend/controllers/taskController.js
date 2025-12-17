import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createTask = asyncHandler(async (req, res) => {
  const task = await prisma.task.create({
    data: req.body,
  });

  await prisma.activityLog.create({
    data: {
      taskId: task.id,
      userId: req.user.id,
      action: "CREATED",
    },
  });

  res.status(StatusCodes.CREATED).json(task);
});

export const getTasks = asyncHandler(async (req, res) => {
  const {
    project,
    status,
    priority,
    title,
    page = "1",
    limit = "10",
  } = req.query;

  const userId = req.user.id;

  const pageNumber = Math.max(Number(page), 1);
  const pageSize = Math.min(Number(limit), 100);
  const skip = (pageNumber - 1) * pageSize;

  // Build filters dynamically
  const where = {
    assignedTo: userId, // only tasks assigned to current user
    projectId: project || undefined,
    status: status || undefined,
    priority: priority || undefined,
    title: title
      ? {
          contains: title,
          mode: "insensitive",
        }
      : undefined,
  };

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        assignee: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
      },
    }),
    prisma.task.count({ where }),
  ]);

  res.status(StatusCodes.OK).json({
    data: tasks,
    meta: {
      total,
      page: pageNumber,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  });
});

export const getTaskDetails = asyncHandler(async (req, res) => {
  const taskId = req.params.id;
  const userId = req.user.id;

  // Fetch the task assigned to current user along with project, workspace, assignee, and logs
  const task = await prisma.task.findFirst({
    where: {
      id: taskId,
      assignedTo: userId, // only tasks assigned to current user
    },
    include: {
      assignee: { select: { id: true, name: true, email: true } },
      project: {
        select: {
          id: true,
          name: true,
          workspace: {
            select: {
              id: true,
              name: true,
              members: { select: { userId: true } },
            },
          },
        },
      },
      logs: {
        include: {
          user: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!task) {
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "Task not found" });
  }

  res.status(StatusCodes.OK).json(task);
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await prisma.task.update({
    where: { id: req.params.id, assignedTo: req.user.id },
    data: req.body,
  });

  await prisma.activityLog.create({
    data: {
      taskId: task.id,
      userId: req.user.id,
      action: "UPDATED",
    },
  });

  res
    .status(StatusCodes.OK)
    .json({ ...task, msg: " Task Updated Successfully." });
});

export const deleteTask = asyncHandler(async (req, res) => {
  await prisma.task.delete({ where: { id: req.params.id } });
  res.status(StatusCodes.OK).send();
});

export const getTaskLogs = asyncHandler(async (req, res) => {
  const logs = await prisma.activityLog.findMany({
    where: { taskId: req.params.id },
  });

  res.status(StatusCodes.OK).json(logs);
});
