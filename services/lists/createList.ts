import api from "@/services/api";
import { CreateListDto, List } from "@/services/types";

export async function createList(data: CreateListDto): Promise<List> {
  const response = await api.post<List>("/list", data);
  return response.data;
}
