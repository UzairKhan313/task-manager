import { StatusCodes } from "http-status-codes";
import { prisma } from "../config/db.js";
import asyncHandler from "../utils/asyncHandler.js";

// Get all users (remove sensitive info)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  res.status(StatusCodes.OK).json(users);
});

// Get a single user by id (protected)
export const getUserById = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!user)
    return res.status(StatusCodes.NOT_FOUND).json({ msg: "User not found" });

  res.status(StatusCodes.OK).json(user);
});
