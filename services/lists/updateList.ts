import api from "@/services/api";
import { UpdateListDto, List } from "@/services/types";

export async function updateList(data: UpdateListDto): Promise<List> {
  const response = await api.put<List>("/list", data);
  return response.data;
}
