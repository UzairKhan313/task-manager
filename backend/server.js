import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import workspaceRoutes from "./routes/workspacesRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import tasksRoutes from "./routes/taskRoutes.js";

import { connectToDatabase } from "./config/db.js";
import errorHandlerMiddleware from "./middleware/ErrorHandler.js";

dotenv.config();

const app = express();

app.use(cors());
connectToDatabase();

const port = process.env.PORT || 3000;

// Middleware
app.use(helmet());

app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/workspaces", workspaceRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/tasks", tasksRoutes);
app.use("/api/v1/users", userRoutes);

app.use((req, res) => {
  res.status(404).json({ msg: "not found" });
});

app.use(errorHandlerMiddleware);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// process.on("unhandledRejection", (err) => {
//   console.log("Unhandled Rejection : ", err);
//   server.close(async () => {
//     await disConnectToDatabase();
//     process.exit(1);
//   });
// });

// process.on("uncaughtException", (err) => {
//   console.log("Uncaught Exception : ", err);
//   server.close(async () => {
//     await disConnectToDatabase();
//     process.exit(1);
//   });
// });

// process.on("SIGTERM", (err) => {
//   console.log("SIGTERM  Rejection : ", err);
//   server.close(async () => {
//     await disConnectToDatabase();
//     process.exit(1);
//   });
// });
