import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

export interface PreferencesState {
  showOnlyFavorites: boolean;
  theme: ThemeMode;
}

const initialState: PreferencesState = {
  showOnlyFavorites: false,
  theme: "light",
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    setShowOnlyFavorites(state, action: PayloadAction<boolean>) {
      state.showOnlyFavorites = action.payload;
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
  },
});

export const { setShowOnlyFavorites, setTheme } = preferencesSlice.actions;
export default preferencesSlice.reducer;

