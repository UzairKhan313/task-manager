import { LoginSchemaType, RegisterSchemaType } from "@/schema/authSchema";
import api from "@/utils/api";

export const loginAction = async (data: LoginSchemaType) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

export async function registerAction(data: RegisterSchemaType) {
  const response = await api.post("/auth/register", data);

  return response.data;
}
