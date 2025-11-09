import { useTodosContext } from '@/context/TodoContext';
import { CreateTodo } from '@/interface/todo.interface';
import { router } from 'expo-router';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const CreateTodoScreen = () => {

  const { onCreateNewTodo, loading } = useTodosContext()

  const { control, handleSubmit, formState: { errors }, reset } = useForm<CreateTodo>({
    defaultValues: { title: '', description: '' },
  });

  const onSubmit = async (data: CreateTodo) => {
    const created = await onCreateNewTodo(data);
    if ( created ) {
      router.push('/list-todos')
      reset()
    }
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loaderText}>Guardando todo...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Crear nuevo Todo</Text>

      <Text style={styles.label}>Título</Text>
      <Controller
        control={control}
        name="title"
        rules={{ required: 'El título es obligatorio' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            placeholder="Escribe el título..."
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {errors.title && <Text style={styles.error}>{errors.title.message}</Text>}

      <Text style={styles.label}>Descripción</Text>
      <Controller
        control={control}
        name="description"
        rules={{ required: 'La descripción es obligatoria' }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, styles.textarea, errors.description && styles.inputError]}
            placeholder="Escribe la descripción..."
            value={value}
            multiline
            numberOfLines={4}
            onChangeText={onChange}
          />
        )}
      />
      {errors.description && <Text style={styles.error}>{errors.description.message}</Text>}

      <View style={styles.buttonContainer}>
        <Button title="Guardar Todo" color="#007AFF" onPress={handleSubmit(onSubmit)} />
      </View>
    </View>
  );
};

export default CreateTodoScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 6,
    marginBottom: 10,
    fontSize: 16,
    color: '#333',
  },
  textarea: {
    textAlignVertical: 'top',
    height: 100,
  },
  inputError: {
    borderColor: '#ff4d4d',
  },
  error: {
    color: '#ff4d4d',
    marginBottom: 8,
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: 10,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loaderText: {
    marginTop: 10,
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
