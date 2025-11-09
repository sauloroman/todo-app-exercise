import { useTodosContext } from '@/context/TodoContext';
import { Todo } from '@/interface/todo.interface';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

const TodoScreen = () => {
  const { id } = useLocalSearchParams();
  const { onGetTodoById, loading, onDeleteTodo, onUpdateTodo } = useTodosContext();
  const [todo, setTodo] = useState<Todo | null>(null);

  useEffect(() => {
    const fetchTodo = async () => {
      if (typeof id !== 'string') return;
      const data = await onGetTodoById(id);
      if (data) setTodo(data);
    };
    fetchTodo();
  }, [id]);

  const onDeleteTodoAc = async () => {
    await onDeleteTodo(id as string);
    router.push('/list-todos');
  };
  
  const onUpdateTodoAc = async () => {
    await onUpdateTodo(id as string, { status: todo?.status === 'completed' ? 'pending' : 'completed' })
    router.push('/list-todos');
  }

  if (loading || !todo) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loaderText}>Cargando tarea...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={24} color="#007AFF" />
        <Text style={styles.backText}>Volver</Text>
      </Pressable>

      <Text style={styles.title}>{todo.title}</Text>

      <View
        style={[
          styles.statusBadge,
          todo.status === 'completed' ? styles.completed : styles.pending,
        ]}
      >
        <Text style={styles.statusText}>
          {todo.status === 'completed' ? 'Completado' : 'Pendiente'}
        </Text>
      </View>

     <Text style={styles.description}>{todo.description}</Text>

      <View style={styles.actionsContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.deleteButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={onDeleteTodoAc}
        >
          <Ionicons name="trash-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Eliminar</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.completeButton,
            pressed && { opacity: 0.7 },
          ]}
          onPress={onUpdateTodoAc}
        >
          <Ionicons name="checkmark-done-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>{todo.status === 'completed' ? 'Pendiente' : 'Completar' }</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 8,
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  backText: {
    marginLeft: 6,
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 22,
    marginTop: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  completed: {
    backgroundColor: '#10B981',
  },
  pending: {
    backgroundColor: '#F59E0B',
  },
  actionsContainer: {
    marginTop: 30,
    flexDirection: 'column',
    gap: 12,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
  },
  completeButton: {
    backgroundColor: '#22C55E',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    marginLeft: 6,
  },
});
