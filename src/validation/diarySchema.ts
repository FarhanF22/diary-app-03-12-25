import { z } from "zod";

export const diaryFormSchema = z.object({
  title: z
    .string()
    .min(3, "Judul minimal 3 karakter")
    .max(100, "Judul maksimal 100 karakter"),
  content: z
    .string()
    .min(10, "Isi diary minimal 10 karakter")
    .max(5000, "Isi diary terlalu panjang"),
});

export type DiaryFormValues = z.infer<typeof diaryFormSchema>;

