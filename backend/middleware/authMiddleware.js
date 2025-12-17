import jwt from "jsonwebtoken";
import { UnauthenticatedError } from "../errors/CustomError.js";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) throw new UnauthenticatedError("authentication invalid");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log(req.user);

    next();
  } catch {
    throw new UnauthenticatedError("authentication invalid");
  }
};

export default authMiddleware;
