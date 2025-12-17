import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createWorkspace = asyncHandler(async (req, res) => {
  const workspace = await prisma.workspace.create({
    data: {
      name: req.body.name,
      createdBy: req.user.id,
      members: {
        create: {
          userId: req.user.id,
          role: "ADMIN",
        },
      },
    },
  });

  res
    .status(StatusCodes.CREATED)
    .json({ ...workspace, msg: "Workspace Created Successfully." });
});

export const getWorkspace = asyncHandler(async (req, res) => {
  const workspace = await prisma.workspace.findFirst({
    where: {
      id: req.params.id,
      members: { some: { userId: req.user.id } },
    },
    include: {
      projects: true,
      members: {
        select: {
          id: true, // member id

          user: {
            select: {
              email: true,
              name: true,
            },
          },
        },
      },
      creator: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!workspace)
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "Not found" });

  res.status(StatusCodes.ACCEPTED).json(workspace);
});

export const getMyWorkspaces = asyncHandler(async (req, res) => {
  const workspaces = await prisma.workspace.findMany({
    where: {
      members: { some: { userId: req.user.id } },
    },
    include: { projects: true, members: true },
  });

  if (!workspaces.length === 0)
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ msg: "Workspaces Not found" });

  res.status(StatusCodes.ACCEPTED).json(workspaces);
});

export const addMember = asyncHandler(async (req, res) => {
  const { userId, role } = req.body;

  const member = await prisma.workspaceMember.create({
    data: {
      workspaceId: req.params.id,
      userId,
      role,
    },
  });

  res.status(StatusCodes.CREATED).json({ msg: "Member added", member });
});
