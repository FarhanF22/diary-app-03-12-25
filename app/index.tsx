import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";

import { useDiaries } from "../src/hooks/useDiaries";
import { useDeleteDiary } from "../src/hooks/useDeleteDiary";

import { useAppDispatch, useAppSelector } from "../src/store/hooks";
import { setShowOnlyFavorites } from "../src/features/preferences/preferencesSlice";
import { toggleFavorite } from "../src/features/favorites/favoritesSlice";
import { Diary } from "../src/types/diary";

export default function DiaryListScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { showOnlyFavorites } = useAppSelector(
    (state) => state.preferences
  );
  const favoriteIds = useAppSelector(
    (state) => state.favorites.ids
  );

  const { data, isLoading, isError, refetch } = useDiaries();
  const deleteDiary = useDeleteDiary();

  const diaries = data ?? [];
  const filteredDiaries = showOnlyFavorites
    ? diaries.filter((d) => favoriteIds.includes(String(d.id)))
    : diaries;

  function handleDelete(id: string) {
    deleteDiary.mutate(id);
  }

  function handleToggleFavorite(id: string) {
    dispatch(toggleFavorite(id));
  }

  // LOADING UI
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Memuat diary...</Text>
      </View>
    );
  }

  // ERROR UI
  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Gagal memuat data.</Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => refetch()}
        >
          <Text style={styles.primaryButtonText}>Coba lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // MAIN UI
  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Diary Kamu</Text>
          <Text style={styles.subtitle}>Catatan harian sederhana</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/diary/new")}
        >
          <Text style={styles.addButtonText}>+ Diary</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Tampilkan favorit saja</Text>

        <Switch
          value={showOnlyFavorites}
          onValueChange={(val) => dispatch(setShowOnlyFavorites(val))}
        />
      </View>

      <FlatList
        data={filteredDiaries}
        keyExtractor={(item: Diary) => String(item.id)}
        contentContainerStyle={
          filteredDiaries.length === 0 && styles.emptyContainer
        }
        renderItem={({ item }) => {
          const isFavorite = favoriteIds.includes(String(item.id));

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/diary/${item.id}`)}
            >
              <View style={styles.cardHeaderRow}>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.title}
                </Text>

                <TouchableOpacity
                  onPress={() => handleToggleFavorite(String(item.id))}
                  hitSlop={8}
                >
                  <Text style={styles.favoriteIcon}>
                    {isFavorite ? "★" : "☆"}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.cardContent} numberOfLines={2}>
                {item.content}
              </Text>

              <View style={styles.cardFooterRow}>
                <TouchableOpacity onPress={() => handleDelete(String(item.id))}>
                  <Text style={styles.deleteText}>Hapus</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => router.push(`/diary/${item.id}`)}
                >
                  <Text style={styles.detailText}>Lihat & Edit</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.mutedText}>
              Belum ada diary. Tambahkan catatan pertama Anda.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F7F7FA",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  center: {
    flex: 1,
    backgroundColor: "#F7F7FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  addButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  filterLabel: {
    fontSize: 14,
    color: "#111827",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 6,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginRight: 8,
  },
  favoriteIcon: {
    fontSize: 18,
    color: "#F59E0B",
  },
  cardContent: {
    fontSize: 14,
    color: "#4B5563",
    marginBottom: 8,
  },
  cardFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteText: {
    fontSize: 13,
    color: "#EF4444",
    fontWeight: "500",
  },
  detailText: {
    fontSize: 13,
    color: "#2563EB",
    fontWeight: "500",
  },
  mutedText: {
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
  },
  errorText: {
    fontSize: 14,
    color: "#DC2626",
    textAlign: "center",
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    marginTop: 8,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
