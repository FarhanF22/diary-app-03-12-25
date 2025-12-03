import AsyncStorage from "@react-native-async-storage/async-storage";
import { RootState } from "./index";
import { PreferencesState } from "../features/preferences/preferencesSlice";
import { FavoritesState } from "../features/favorites/favoritesSlice";

export const UI_STATE_STORAGE_KEY = "diary_ui_state";

export type PersistedUiState = {
  preferences: PreferencesState;
  favorites: FavoritesState;
};

export async function loadUiState(): Promise<PersistedUiState | null> {
  try {
    const raw = await AsyncStorage.getItem(UI_STATE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedUiState;
  } catch (error) {
    console.warn("Gagal memuat UI state:", error);
    return null;
  }
}

export async function saveUiState(state: RootState): Promise<void> {
  try {
    const toPersist: PersistedUiState = {
      preferences: state.preferences,
      favorites: state.favorites,
    };
    await AsyncStorage.setItem(
      UI_STATE_STORAGE_KEY,
      JSON.stringify(toPersist)
    );
  } catch (error) {
    console.warn("Gagal menyimpan UI state:", error);
  }
}

