import { WorkspaceInput } from "@/schema/workspaceSchema";
import api from "@/utils/api";

export const getWorkspaces = async (token: string) => {
  const res = await api.get("/workspaces/mine", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export async function createWorkspace(token: string, data: WorkspaceInput) {
  const response = await api.post("/workspaces/", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

export async function getWorkspaceDetails(token: string, id: string) {
  const response = await api.get(`/workspaces/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

export async function addMemberToWorkspace(id: string, data: WorkspaceInput) {
  const response = await api.post(`/workspaces/${id}/members`, data);

  return response.data;
}
