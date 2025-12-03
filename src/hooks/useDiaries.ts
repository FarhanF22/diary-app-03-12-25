import { useQuery } from "@tanstack/react-query";
import { Diary } from "../types/diary";
import { diaryRepository } from "../repositories/diaryRepository";

export function useDiaries() {
  return useQuery<Diary[]>({
    queryKey: ["diaries"],
    queryFn: () => diaryRepository.getAll(),
  });
}

