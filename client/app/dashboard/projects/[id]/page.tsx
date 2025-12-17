"use client";

import { getProjectDetails } from "@/actions/projectActions";
import Loader from "@/components/shared/Loader";
import NotFound from "@/components/shared/NotFound";

import { getErrorMessage } from "@/utils/error";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { Calendar, FolderKanban } from "lucide-react";
import TaskCard from "@/components/tasks/TaskCard";
import AddTaskDialog from "@/components/tasks/TaskForm";

const ProjectDetailsPage = () => {
  const params = useParams();
  const projectId = params.id as string;

  const {
    data: project,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => getProjectDetails(projectId),
    enabled: !!projectId,
    refetchOnWindowFocus: false,
  });

  // 🔹 Loading
  if (isLoading) return <Loader />;

  // 🔹 Error
  if (isError) {
    return <NotFound title="Project not found" desc={getErrorMessage(error)} />;
  }

  if (!isError && project) {
    return (
      <div className="space-y-8 p-6">
        {/* Project Header */}
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-start gap-3">
            <FolderKanban className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-2xl font-semibold">{project?.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {project?.description || "No description provided"}
              </p>

              <div className="mt-4 flex items-center gap-6 text-sm text-muted-foreground">
                <span>
                  Workspace:{" "}
                  <span className="font-medium text-foreground">
                    {project.workspace.name}
                  </span>
                </span>

                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(project.createdAt).toLocaleDateString()}
                </span>

                <span>
                  Tasks:{" "}
                  <span className="font-medium text-foreground">
                    {project._count.tasks}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Tasks</h2>
            <AddTaskDialog projectId={projectId} />
          </div>

          {project?.tasks.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No tasks added to this project yet.
            </p>
          ) : (
            <div className="space-y-3">
              {project?.tasks?.map((task: any) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }
};

export default ProjectDetailsPage;
