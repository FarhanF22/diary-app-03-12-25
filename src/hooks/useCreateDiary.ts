import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diaryRepository } from "../repositories/diaryRepository";
import { CreateDiaryPayload, Diary } from "../types/diary";

export function useCreateDiary() {
  const queryClient = useQueryClient();

  return useMutation<Diary, Error, CreateDiaryPayload>({
    mutationFn: (payload) => diaryRepository.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diaries"] });
    },
  });
}

