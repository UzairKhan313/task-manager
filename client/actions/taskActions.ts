import api from "@/utils/api";

export const getMyTasks = async () => {
  const res = await api.get("/tasks");
  return res.data;
};

export async function createTaskAction(data: any) {
  const response = await api.post("/tasks/", data);

  return response.data;
}

export async function getTaskDetails(id: string) {
  const response = await api.get(`/tasks/${id}`);

  return response.data;
}

export async function updateTaskAction(id: string, data: any) {
  const response = await api.patch(`/tasks/${id}`, data);
  return response.data;
}
