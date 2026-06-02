import api from "@/services/api";
import { Task } from "@/services/types";

export async function getAllTasks(): Promise<Task[]> {
  const response = await api.get<Task[]>("/todo", { params: { full: true } });
  return response.data;
}
