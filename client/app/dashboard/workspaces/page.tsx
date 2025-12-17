"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { getWorkspaces } from "@/actions/workspaceActions";
import { WorkspaceCard } from "@/components/workspace/WorkspaceCard";
import { useRouter } from "next/navigation";

const AllWorkspacePage = () => {
  const { token } = useAuthStore((state) => state);
  const router = useRouter();

  const { data: workspaces, isLoading } = useQuery({
    queryKey: ["workspaces"],
    queryFn: async () => getWorkspaces(token!),
    refetchOnWindowFocus: false,
  });

  const navigateToCreateWorkspace = () => {
    router.push(`/dashboard/workspaces/create`);
  };
  return (
    <div className="space-y-6">
      {/* Workspaces & Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">
              Your Workspaces
            </h2>
            <Button onClick={navigateToCreateWorkspace}>
              <Plus className="mr-2 h-4 w-4" /> New Workspace
            </Button>
          </div>

          {isLoading ? (
            <div className="grid gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="h-24" />
                </Card>
              ))}
            </div>
          ) : workspaces?.length > 0 ? (
            <div className="grid gap-4">
              {workspaces.map((workspace: any) => (
                <WorkspaceCard key={workspace.id} workspace={workspace} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-10 text-center">
                <p className="text-muted-foreground">
                  No workspaces yet. Create your first workspace!
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={navigateToCreateWorkspace}
                >
                  <Plus className="mr-2 h-4 w-4" /> Create Workspace
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllWorkspacePage;
