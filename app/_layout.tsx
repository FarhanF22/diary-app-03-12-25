import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Provider as ReduxProvider } from "react-redux";
import { store } from "../src/store";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { loadUiState } from "../src/store/persistence";
import { setShowOnlyFavorites, setTheme } from "../src/features/preferences/preferencesSlice";
import { setFavorites } from "../src/features/favorites/favoritesSlice";

const queryClient = new QueryClient();

function RootStack() {
  useEffect(() => {
    (async () => {
      const persisted = await loadUiState();
      if (persisted) {
        store.dispatch(setShowOnlyFavorites(persisted.preferences.showOnlyFavorites));
        store.dispatch(setTheme(persisted.preferences.theme));
        store.dispatch(setFavorites(persisted.favorites.ids));
      }
    })();
  }, []);

  return (
    <Stack>
      <Stack.Screen
      name="index"
        options={{ title: "Diary", headerShadowVisible: false }}
      />
      <Stack.Screen
      name="diary/new"
        options={{ title: "Tambah Diary", headerShadowVisible: false }}
      />
      <Stack.Screen
      name="diary/[id]"
        options={{ title: "Detail Diary", headerShadowVisible: false }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <RootStack />
        </QueryClientProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  );
}

