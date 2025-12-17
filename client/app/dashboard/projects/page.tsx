"use client";

import { getMyProjects } from "@/actions/projectActions";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { Loader2 } from "lucide-react";
import Loader from "@/components/shared/Loader";
import NotFound from "@/components/shared/NotFound";
import { getErrorMessage } from "@/utils/error";
import ProjectCard from "@/components/project/ProjectCard";

const ProjectsPage = () => {
  const router = useRouter();

  const {
    data: projects,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: getMyProjects,
    refetchOnWindowFocus: false,
  });

  // 🔹 Loading State
  if (isLoading) {
    return <Loader />;
  }

  // 🔹 Error State
  if (isError) {
    return (
      <NotFound
        title="failed to Fetch Projects"
        desc={getErrorMessage(error)}
      />
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">My Projects</h1>
          <p className="text-sm text-muted-foreground">
            Manage and track your workspace projects
          </p>
        </div>
      </div>

      {/* Empty State */}
      {projects?.projects?.length === 0 ? (
        <div className="flex h-[50vh] flex-col items-center justify-center gap-2">
          <p className="text-sm text-muted-foreground">No projects found</p>
          <button
            onClick={() => router.push("/projects/create")}
            className="text-sm text-primary hover:underline"
          >
            Create your first project
          </button>
        </div>
      ) : (
        /* Projects Grid */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects?.projects?.map((project: any) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
