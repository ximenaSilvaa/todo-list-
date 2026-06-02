import api from "@/services/api";
import { RegisterUserDto, User } from "@/services/types";

export async function register(data: RegisterUserDto): Promise<User> {
  const response = await api.post<User>("/user", data);
  return response.data;
}
