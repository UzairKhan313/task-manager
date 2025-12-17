import api from "@/utils/api";

export const getMyProjects = async () => {
  const res = await api.get("/projects/mine");
  return res.data;
};

export const getProjectDetails = async (id: string) => {
  const res = await api.get(`/projects/${id}`);
  return res.data;
};

export async function createWorkspaceProjectAction(token: string, data: any) {
  const response = await api.post("/projects/", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}
