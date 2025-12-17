"use client";

import { getMyTasks } from "@/actions/taskActions";
import { useQuery } from "@tanstack/react-query";
import TaskCard from "@/components/tasks/TaskCard";
import Loader from "@/components/shared/Loader";
import NotFound from "@/components/shared/NotFound";
import { getErrorMessage } from "@/utils/error";

const TasksPage = () => {
  const {
    data: tasks,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getMyTasks,
    refetchOnWindowFocus: false,
  });

  // Loading state
  if (isLoading) return <Loader />;

  // Error state
  if (isError) {
    return (
      <NotFound title="Failed to fetch tasks" desc={getErrorMessage(error)} />
    );
  }

  // Empty state
  if (!tasks || tasks.length === 0) {
    return (
      <NotFound
        title="No tasks found"
        desc="You currently have no tasks assigned."
      />
    );
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">My Tasks</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks?.data?.map((task: any) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
