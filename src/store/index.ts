import { configureStore, Middleware } from "@reduxjs/toolkit";
import preferencesReducer from "../features/preferences/preferencesSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import { saveUiState } from "./persistence";

const uiPersistenceMiddleware: Middleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  const state = storeApi.getState();

  void saveUiState(state);

  return result;
};

export const store = configureStore({
  reducer: {
    preferences: preferencesReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(uiPersistenceMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
