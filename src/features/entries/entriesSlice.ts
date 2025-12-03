import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit';
export type Entry = {
  id: string;
  title: string;
  date: string;
  preview: string;
  moodUri?: string;
  favorite?: boolean;
};

type EntriesState = {
  list: Entry[];
};

const initialState: EntriesState = {
  list: [],
};

const entriesSlice = createSlice({
  name: 'entries',
  initialState,
  reducers: {
    addEntry: {
      prepare: (data: Omit<Entry, 'id' | 'favorite'>) => ({
        payload: { ...data, id: nanoid(), favorite: false as const },
      }),
      reducer: (state, action: PayloadAction<Entry>) => {
        state.list.unshift(action.payload);
      },
    },
    updateEntry: (state, action: PayloadAction<{ id: string; changes: Partial<Entry> }>) => {
      const it = state.list.find(e => e.id === action.payload.id);
      if (it) Object.assign(it, action.payload.changes);
    },
    deleteEntry: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter(e => e.id !== action.payload);
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const it = state.list.find(e => e.id === action.payload);
      if (it) it.favorite = !it.favorite;
    },
  },
});

export const { addEntry, updateEntry, deleteEntry, toggleFavorite } = entriesSlice.actions;
export default entriesSlice.reducer;
