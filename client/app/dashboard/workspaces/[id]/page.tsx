"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { FolderKanban, Plus, UserPlus } from "lucide-react";

import { getWorkspaceDetails } from "@/actions/workspaceActions";
import { useAuthStore } from "@/store/authStore";
import UserCard from "@/components/user/UserCard";
import ProjectCard from "@/components/project/ProjectCard";
import NotFound from "@/components/shared/NotFound";
import { getErrorMessage } from "@/utils/error";
import Loader from "@/components/shared/Loader";
import { useState } from "react";
import { CreateProjectForm } from "@/components/project/CreateProjectForm";
import AddMemberDialog from "@/components/workspace/AddMemberDailog";

export default function WorkspaceDetailsPage() {
  const params = useParams();
  const workspaceId = params.id as string;
  const [isOpen, setIsOpen] = useState(false);
  const { token } = useAuthStore((state) => state);

  // Fetch workspace details
  const {
    data: workspace,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["workspace", workspaceId],
    queryFn: async () => getWorkspaceDetails(token!, workspaceId),
    enabled: !!workspaceId,
  });

  // Loading state
  if (isLoading) {
    return <Loader />;
  }

  // Error state
  if (isError) {
    return (
      <NotFound
        title="Failed to load workspace"
        desc={getErrorMessage(error)}
      />
    );
  }

  if (!workspace) {
    return (
      <NotFound
        title="Workspace not found"
        desc="The workspace you're looking for doesn't exist."
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <FolderKanban className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {workspace.name}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>Created by {workspace.creator?.name || "Unknown"}</span>
                <span>•</span>
                <span>
                  {new Date(workspace.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Projects</CardTitle>
              <CardDescription>
                All projects in {workspace.name}
              </CardDescription>
            </div>
            <Button type="button" onClick={() => setIsOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> New Project
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {workspace.projects?.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {workspace.projects.map((project: any) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <NotFound
              title="No projects yet"
              desc="  Create your first project to get started"
            />
          )}
        </CardContent>
      </Card>

      {/* Members Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Team Members</CardTitle>
              <CardDescription>
                {workspace.members?.length || 0} members in {workspace.name}
              </CardDescription>
            </div>
            {/* <Button>
              <UserPlus className="mr-2 h-4 w-4" /> Invite Member
            </Button> */}
            <AddMemberDialog workspaceId={workspace.id} />
          </div>
        </CardHeader>
        <CardContent>
          {workspace.members?.length > 0 ? (
            <div className="space-y-3">
              {workspace.members.map((member: any) => (
                <UserCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <NotFound
              title="No members yet"
              desc="Invite team members to collaborate"
            />
          )}
        </CardContent>
      </Card>

      {isOpen && (
        <CreateProjectForm
          open={isOpen}
          onClose={setIsOpen}
          workspaceId={workspace.id}
        />
      )}
    </div>
  );
}
