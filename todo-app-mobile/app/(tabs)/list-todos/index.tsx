import { useTodosContext } from "@/context/TodoContext";
import { Todo } from "@/interface/todo.interface";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const ListTodosScreen = () => {
  const { todos, onGetTodos, loading } = useTodosContext()

  useEffect(() => {onGetTodos()}, [])

  const renderTodo = ({ item }: { item: Todo }) => (
    <Pressable onPress={() => router.push(`/todo/${item.id}`)} style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.title}>{item.title}</Text>
        <View
          style={[
            styles.statusBadge,
            item.status === "completed" ? styles.completed : styles.pending,
          ]}
        >
          <Text style={styles.statusText}>
            {item.status === "completed" ? "Completado" : "Pendiente"}
          </Text>
        </View>
      </View>
      <Text style={styles.description}>{item.description}</Text>
    </Pressable>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Mis Tareas</Text>

      {loading && <Text style={styles.loading}>Cargando...</Text>}

      {!loading && todos.length === 0 && (
        <Text style={styles.empty}>No hay tareas registradas</Text>
      )}

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderTodo}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </ScrollView>
  );
};

export default ListTodosScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
  },
  loading: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
  },
  empty: {
    fontSize: 16,
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    flexShrink: 1,
  },
  description: {
    fontSize: 15,
    color: "#4B5563",
    marginTop: 4,
  },
  statusBadge: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  statusText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  completed: {
    backgroundColor: "#10B981", // verde
  },
  pending: {
    backgroundColor: "#F59E0B", // amarillo
  },
});
