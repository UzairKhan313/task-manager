"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WorkspaceCard } from "@/components/workspace/WorkspaceCard";

import { Plus, Briefcase, Clock, CheckCircle } from "lucide-react";

interface Stats {
  totalWorkspaces: number;
  totalProjects: number;
  pendingTasks: number;
  completedTasks: number;
}

// DUMMY DATA
const DUMMY_WORKSPACES = [
  {
    id: "1",
    name: "Marketing Team",
    createdBy: "John Doe",
    createdAt: "2024-01-15",
    projects: [],
    members: [],
  },
];

const DUMMY_STATS: Stats = {
  totalWorkspaces: 4,
  totalProjects: 10,
  pendingTasks: 24,
  completedTasks: 156,
};

// DUMMY ACTIVITY DATA for ActivityFeed component
const DUMMY_ACTIVITIES = [
  {
    id: "1",
    user_name: "John Doe",
    action: "created",
    target: "task",
    target_name: "Homepage redesign",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    user_name: "Jane Smith",
    action: "completed",
    target: "task",
    target_name: "API Documentation",
    timestamp: "4 hours ago",
  },
];

export default function DashboardPage() {
  const [workspaces, setWorkspaces] = useState<any>([]);
  const [stats, setStats] = useState<Stats>({
    totalWorkspaces: 0,
    totalProjects: 0,
    pendingTasks: 0,
    completedTasks: 0,
  });
  const [showCreateWorkspace, setShowCreateWorkspace] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with timeout
    setTimeout(() => {
      setWorkspaces(DUMMY_WORKSPACES);
      setStats(DUMMY_STATS);
      setLoading(false);
    }, 1000); // 1 second delay to simulate loading
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Workspaces</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalWorkspaces}</div>
            <p className="text-xs text-muted-foreground mt-1">
              +1 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projects</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProjects}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across all workspaces
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">Need attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">This quarter</p>
          </CardContent>
        </Card>
      </div>

      {/* Workspaces & Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">
              Your Workspaces
            </h2>
            <Button onClick={() => setShowCreateWorkspace(true)}>
              <Plus className="mr-2 h-4 w-4" /> New Workspace
            </Button>
          </div>

          {loading ? (
            <div className="grid gap-4">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="h-24" />
                </Card>
              ))}
            </div>
          ) : workspaces.length > 0 ? (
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
                  onClick={() => setShowCreateWorkspace(true)}
                >
                  <Plus className="mr-2 h-4 w-4" /> Create Workspace
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {DUMMY_ACTIVITIES.map((activity) => (
              <Card key={activity.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      <span className="text-xs font-semibold text-primary">
                        {activity.user_name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm">
                        <span className="font-medium">
                          {activity.user_name}
                        </span>{" "}
                        {activity.action}{" "}
                        <span className="font-medium text-primary">
                          {activity.target_name}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {activity.timestamp}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            View All Activity
          </Button>
        </div>
      </div>
    </div>
  );
}
