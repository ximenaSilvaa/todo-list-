import api from "@/services/api";
import { List } from "@/services/types";

export async function getLists(): Promise<List[]> {
  const response = await api.get<List[]>("/list");
  return response.data;
}
