import { apiClient } from "../api/apiClient";
import {
  Diary,
  CreateDiaryPayload,
  UpdateDiaryPayload,
} from "../types/diary";

export const diaryRepository = {
  async getAll(): Promise<Diary[]> {
    const response = await apiClient.get<Diary[]>("/diary");
    return response.data;
  },

  async getById(id: string): Promise<Diary> {
    const response = await apiClient.get<Diary>(`/diary/${id}`);
    return response.data;
  },

  async create(payload: CreateDiaryPayload): Promise<Diary> {
    const response = await apiClient.post<Diary>("/diary", payload);
    return response.data;
  },

  async update(payload: UpdateDiaryPayload): Promise<Diary> {
    const { id, ...body } = payload;
    const response = await apiClient.put<Diary>(`/diary/${id}`, body);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/diary/${id}`);
  },
};

