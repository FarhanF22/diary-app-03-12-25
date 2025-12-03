export type Diary = {
  id: string;        // id dari Xano (umumnya integer, dikonversi ke string)
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export type CreateDiaryPayload = {
  title: string;
  content: string;
};

export type UpdateDiaryPayload = {
  id: string;
  title: string;
  content: string;
};

