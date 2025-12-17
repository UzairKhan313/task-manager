// /components/dashboard/WorkspaceCard.tsx
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, FolderKanban, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

interface WorkspaceCardProps {
  workspace: {
    id: string;
    name: string;
    createdAt: string;
    projects: any;
    members: any;
  };
}

export function WorkspaceCard({ workspace }: WorkspaceCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{workspace.name}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <FolderKanban className="h-4 w-4" />
              <span>{workspace.projects?.length} projects</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{workspace.members?.length} members</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{new Date(workspace.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <Link href={`/dashboard/workspaces/${workspace.id}`}>
            <Button size="sm" variant="ghost">
              Open Workspace
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
