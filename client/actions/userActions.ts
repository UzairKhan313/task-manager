import api from "@/utils/api";

export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};
