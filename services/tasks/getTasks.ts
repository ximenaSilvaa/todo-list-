import api from "@/services/api";
import { Task } from "@/services/types";

export async function getTasks(listId: string): Promise<Task[]> {
  const response = await api.get<Task[]>("/todo/list", {
    params: { id: listId, full: true },
  });
  return response.data;
}
