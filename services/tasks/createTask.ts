import api from "@/services/api";
import { CreateTaskDto, Task } from "@/services/types";

export async function createTask(data: CreateTaskDto): Promise<Task> {
  const response = await api.post<Task>("/todo", data);
  return response.data;
}
