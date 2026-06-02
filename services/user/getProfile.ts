import api from "@/services/api";
import { User } from "@/services/types";

export async function getProfile(): Promise<User> {
  const response = await api.get<User>("/user");
  return response.data;
}
