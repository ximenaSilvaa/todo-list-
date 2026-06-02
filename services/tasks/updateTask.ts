import api from "@/services/api";
import { UpdateTaskDto, Task } from "@/services/types";

export async function updateTask(data: UpdateTaskDto): Promise<Task> {
  const response = await api.put<Task>("/todo", data);
  return response.data;
}
