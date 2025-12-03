import { Entry } from '@/src/features/entries/entriesSlice';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';

export default function DiaryCard(props: Entry & { onPress?: () => void }) {
  const { title, date, preview, moodUri, favorite, onPress } = props;
  return (
    <Pressable onPress={onPress} style={{ flexDirection:'row', gap:12, padding:12, borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, alignItems:'center' }}>
      <Image source={{ uri: moodUri }} style={{ width:56, height:56, borderRadius:28, backgroundColor:'#EEF2FF' }} />
      <View style={{ flex:1 }}>
        <Text style={{ fontSize:16, fontWeight:'700' }}>
          {title} {favorite ? '★' : '☆'}
        </Text>
        <Text style={{ fontSize:12, color:'#6b7280', marginBottom:4 }}>{date}</Text>
        <Text numberOfLines={2}>{preview}</Text>
      </View>
    </Pressable>
  );
}