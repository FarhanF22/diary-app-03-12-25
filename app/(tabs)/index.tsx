import React, { useMemo, useState } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import DiaryCard from '../../src/components/DiaryCard';
import { useAppSelector } from '../../src/store/hooks';
import { makeSelectFiltered } from '../../src/features/entries/selectors';
import type { Entry } from '../../src/features/entries/entriesSlice';

export default function HomeScreen() {
  const router = useRouter();
  const [q, setQ] = useState('');

  // selector memo per query
  const selectFiltered = useMemo(() => makeSelectFiltered(q), [q]);
  const data = useAppSelector(selectFiltered);

  return (
    <View style={{ flex:1, padding:16, gap:12 }}>
      <TextInput
        placeholder="Cari entri…"
        value={q}
        onChangeText={setQ}
        style={{ borderWidth:1, borderRadius:12, padding:10 }}
      />
      <FlatList<Entry>
        data={data}
        keyExtractor={it => it.id}
        renderItem={({ item }) => (
          <DiaryCard
            {...item}
            onPress={() =>
              router.push({ pathname: '/detail/[id]', params: { id: item.id, title: item.title } })
            }
          />
        )}
      />
    </View>
  );
}
