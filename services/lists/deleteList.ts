import api from "@/services/api";

export async function deleteList(id: string): Promise<void> {
  await api.delete("/list", { params: { id } });
}
