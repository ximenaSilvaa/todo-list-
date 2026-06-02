export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface User {
  id: string;
  fullName: string;
  email: string;
  active: boolean;
  firebaseUuid: string;
}

export interface Comment {
  content: string;
  authorName: string;
}

export interface List {
  id: string;
  title: string;
  description: string;
  owner_id: string;
  visibility: boolean;
  comments: Comment[] | null;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  uuid: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string | null;
  completedAt: string | null;
  dueDate: string | null;
  listUuid: string;
  priority: Priority;
  ownerId: string;
  categories: Category[] | null;
}

export interface RegisterUserDto {
  email: string;
  password: string;
  passwordConfirmation: string;
  fullName: string;
}

export interface CreateListDto {
  title: string;
  description: string;
  visibility: boolean;
}

export interface UpdateListDto {
  id: string;
  title: string;
  description: string;
  visibility: boolean;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  dueDate?: string | null;
  priority: Priority;
  listUuid: string;
}

export interface UpdateTaskDto {
  uuid: string;
  title: string;
  description: string;
  completed: boolean;
  completedAt?: string | null;
  dueDate?: string | null;
  listUuid: string;
  priority: Priority;
  ownerId?: string;
}
