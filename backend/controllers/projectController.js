import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createProject = asyncHandler(async (req, res) => {
  const project = await prisma.project.create({
    data: req.body,
  });

  res
    .status(StatusCodes.CREATED)
    .json({ ...project, msg: "Project Created Successfully." });
});

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await prisma.project.findMany({
    where: { workspaceId: req.query.workspace },
  });

  res.status(StatusCodes.OK).json({ ...projects });
});

export const getMyProjects = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const where = {
    workspace: {
      members: {
        some: {
          userId,
        },
      },
    },
  };

  // optional filter by workspace
  if (req.query.workspaceId) {
    where.workspaceId = req.query.workspaceId;
  }

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        workspace: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            tasks: true,
          },
        },
      },
    }),

    prisma.project.count({ where }),
  ]);

  res.status(StatusCodes.OK).json({
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
    projects,
  });
});

export const getProjectDetails = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const projectId = req.params.id;

  console.log("Here is project details ");

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      workspace: {
        members: {
          some: {
            userId,
          },
        },
      },
    },
    include: {
      workspace: {
        select: {
          id: true,
          name: true,
        },
      },
      tasks: {
        orderBy: {
          createdAt: "desc",
        },
        include: {
          assignee: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
      },
      _count: {
        select: {
          tasks: true,
        },
      },
    },
  });

  if (!project) {
    return res.status(StatusCodes.NOT_FOUND).json({
      msg: "Project not found or access denied",
    });
  }

  res.status(StatusCodes.OK).json(project);
});
