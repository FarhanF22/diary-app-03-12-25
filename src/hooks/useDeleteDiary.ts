import { useMutation, useQueryClient } from "@tanstack/react-query";
import { diaryRepository } from "../repositories/diaryRepository";

export function useDeleteDiary() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (id) => diaryRepository.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diaries"] });
    },
  });
}

