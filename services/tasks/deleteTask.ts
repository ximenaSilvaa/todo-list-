import api from "@/services/api";

export async function deleteTask(id: string): Promise<void> {
  await api.delete("/todo", { params: { id } });
}
