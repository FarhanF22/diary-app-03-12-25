import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useDiaryDetail } from "../../src/hooks/useDiaryDetail";
import { useUpdateDiary } from "../../src/hooks/useUpdateDiary";

export default function DiaryDetailScreen() {
    const params = useLocalSearchParams();
    const router = useRouter();

    const idParam = Array.isArray(params.id) ? params.id[0] : params.id;
    const id = idParam ? String(idParam) : undefined;

    const { data, isLoading, isError } = useDiaryDetail(id);
    const updateDiary = useUpdateDiary();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (data) {
            setTitle(data.title);
            setContent(data.content);
        }
    }, [data]);

    function handleSave() {
        if (!id) return;
        if (!title.trim() || !content.trim()) {
            Alert.alert("Validasi", "Judul dan isi tidak boleh kosong.");
            return;
        }

        updateDiary.mutate(
            { id, title, content },
            {
                onSuccess: () => {
                    Alert.alert("Informasi", "Perubahan berhasil disimpan.");
                    router.back();
                },
            }
        );
    }

    if (isLoading) {
        return (
            <View style={styles.center}>
                <Text>Memuat detail diary...</Text>
            </View>
        );
    }

    if (isError || !data) {
        return (
            <View style={styles.center}>
                <Text>Terjadi kesalahan atau data tidak ditemukan.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Detail dan Edit Diary</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={(text) => setTitle(text)}
            />

            <TextInput
            style={[styles.input, styles.textArea]}
            value={content}
            onChangeText={setContent}
            multiline
      />
            <Button
            title={updateDiary.isPending ? "Menyimpan..." : "Simpan Perubahan"}
            onPress={handleSave}
            disabled={updateDiary.isPending}
      />
        </View>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    container: {
        flex: 1,
        padding: 16,
        gap: 8,
    },
    heading: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    textArea: {
        height: 120,
        textAlignVertical: "top",
    },
});

