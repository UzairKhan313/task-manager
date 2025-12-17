"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../ui/card";
import { Calendar, User } from "lucide-react";
import { useRouter } from "next/navigation";

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description?: string;
    dueDate?: string;
    status: string;
    priority: string;
    assignee?: {
      id: string;
      name: string;
      email?: string;
    };
  };
}

const statusColorMap: Record<string, string> = {
  TODO: "bg-gray-100 text-gray-800",
  IN_PROGRESS: "bg-blue-100 text-blue-800",
  REVIEW: "bg-yellow-100 text-yellow-800",
  DONE: "bg-green-100 text-green-800",
  BLOCKED: "bg-red-100 text-red-800",
};

const priorityColorMap: Record<string, string> = {
  LOW: "bg-gray-100 text-gray-800",
  MEDIUM: "bg-yellow-100 text-yellow-800",
  HIGH: "bg-orange-100 text-orange-800",
  URGENT: "bg-red-100 text-red-800",
};

const TaskCard = ({ task }: TaskCardProps) => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/dashboard/tasks/${task.id}`); // Navigate to task details
  };

  return (
    <Card
      onClick={handleNavigate}
      className="cursor-pointer hover:shadow-md transition-shadow"
    >
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {task.description || "No description"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex flex-col gap-1">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                statusColorMap[task.status]
              }`}
            >
              {task.status.replace("_", " ")}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                priorityColorMap[task.priority]
              }`}
            >
              {task.priority}
            </span>
          </div>

          <div className="flex flex-col items-end gap-1 text-xs">
            {task.dueDate && (
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
            {task.assignee && (
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {task.assignee.name}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCard;
