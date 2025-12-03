import { useQuery } from "@tanstack/react-query";
import { Diary } from "../types/diary";
import { diaryRepository } from "../repositories/diaryRepository";

export function useDiaryDetail(id?: string) {
  return useQuery<Diary>({
    queryKey: ["diary", id],
    enabled: !!id,
    queryFn: () => {
      if (!id) {
        throw new Error("ID diary tidak tersedia");
      }
      return diaryRepository.getById(id);
    },
  });
}

