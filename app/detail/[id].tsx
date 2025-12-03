import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { deleteEntry, toggleFavorite } from '../../src/features/entries/entriesSlice';
import { makeSelectById } from '../../src/features/entries/selectors';
import { useAppDispatch, useAppSelector } from '../../src/store/hooks';

export default function DetailScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title?: string }>();
  const dispatch = useAppDispatch();
  const router = useRouter();

  const selectById = React.useMemo(() => makeSelectById(String(id)), [id]);
  const entry = useAppSelector(selectById);

  if (!entry) return <Text style={{ padding:16 }}>Tidak ditemukan</Text>;

  return (
    <>
      <Stack.Screen options={{ title: title ?? entry.title }} />
      <ScrollView contentContainerStyle={{ padding:16, gap:12 }}>
        <Image source={{ uri: entry.moodUri }} style={{ width:'100%', aspectRatio:16/9, borderRadius:12 }} />
        <Text style={{ fontSize:20, fontWeight:'700' }}>{entry.title}</Text>
        <Text style={{ color:'#6B7280' }}>{entry.date}</Text>
        <Text>{entry.preview}</Text>
        <View style={{ flexDirection:'row', gap:12 }}>
          <Pressable onPress={() => dispatch(toggleFavorite(entry.id))} style={{ padding:10, borderWidth:1, borderRadius:10 }}>
            <Text>{entry.favorite ? '★ Unfavorite' : '☆ Favorite'}</Text>
          </Pressable>
          <Pressable
            onPress={() => { dispatch(deleteEntry(entry.id)); router.back(); }}
            style={{ padding:10, backgroundColor:'#EF4444', borderRadius:10 }}>
            <Text style={{ color:'#fff' }}>Hapus</Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}
