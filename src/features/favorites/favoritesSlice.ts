import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FavoritesState {
  ids: string[];
}

const initialState: FavoritesState = {
  ids: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((existingId) => existingId !== id);
      } else {
        state.ids.push(id);
      }
    },
    setFavorites(state, action: PayloadAction<string[]>) {
      state.ids = action.payload;
    },
  },
});

export const { toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;

