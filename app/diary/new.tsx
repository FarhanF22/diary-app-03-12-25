import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { diaryFormSchema, DiaryFormValues } from '../../src/validation/diarySchema';
import { useCreateDiary } from '../../src/hooks/useCreateDiary';

export default function NewDiaryScreen() {
  const router = useRouter();
  const createDiary = useCreateDiary();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DiaryFormValues>({
    resolver: zodResolver(diaryFormSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  });

  async function onSubmit(values: DiaryFormValues) {
    try {
      await createDiary.mutateAsync(values);
      reset();
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert('Gagal menyimpan', 'Terjadi kesalahan saat menyimpan diary.');
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#F7F7FA' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Tambah Diary Baru</Text>
        <Text style={styles.helperText}>Tulis catatan singkat tentang hari ini.</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Judul</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.title && styles.inputError]}
                placeholder="Contoh: Hari pertama kuliah"
                placeholderTextColor="#9CA3AF"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.title && <Text style={styles.errorText}>{errors.title.message}</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Isi Diary</Text>
          <Controller
            control={control}
            name="content"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, styles.textArea, errors.content && styles.inputError]}
                placeholder="Tulis cerita Anda di sini..."
                placeholderTextColor="#9CA3AF"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                multiline
              />
            )}
          />
          {errors.content && <Text style={styles.errorText}>{errors.content.message}</Text>}
        </View>

        <TouchableOpacity
          style={[styles.submitButton, (isSubmitting || createDiary.isPending) && { opacity: 0.7 }]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting || createDiary.isPending}
        >
          <Text style={styles.submitButtonText}>
            {isSubmitting || createDiary.isPending ? 'Menyimpan...' : 'Simpan Diary'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  helperText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    color: '#111827',
  },
  textArea: {
    minHeight: 140,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#F87171',
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: '#DC2626',
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#2563EB',
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
