import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diaryRepository } from "../repositories/diaryRepository";
import { Diary, UpdateDiaryPayload } from "../types/diary";

export function useUpdateDiary() {
  const queryClient = useQueryClient();

  return useMutation<Diary, Error, UpdateDiaryPayload>({
    mutationFn: (payload) => diaryRepository.update(payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["diaries"] });
      queryClient.invalidateQueries({ queryKey: ["diary", variables.id] });
    },
  });
}

