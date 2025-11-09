import { CreateTodo, Todo, UpdateTodo } from "@/interface/todo.interface";
import { useState } from "react";

const API_URL = 'http://192.168.0.131:4000/api/todo';

export const useTodos = () => {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onGetTodos = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      
      if (!res.ok) throw new Error("Error al obtener los todos");

      const data = await res.json();
        
      setTodos(data.todos);
    } catch (err: any) {
      setError(err.message || "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  const onCreateNewTodo = async (createTodo: CreateTodo): Promise<boolean> => {
    try {
      setLoading(true);

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createTodo),
      });

      if (!res.ok) throw new Error("Error al crear el todo");

      const data = await res.json()

      setTodos( prev => [...prev, data.todo ] )

      return true

    } catch (err: any) {
      setError(err.message || "Error inesperado");
    } finally {
      setLoading(false);
    }

    return false
  };

  const onGetTodoById = async ( id: string ): Promise<Todo | undefined> => {
    try {
      setLoading(true)

      const res = await fetch(`${API_URL}/${id}`)

      if ( !res.ok ) throw new Error("Error al obtener el todo");

      const data: { todo: Todo } = await res.json()

      return data.todo
    } catch( error: any ) {
      setError(error.message || "Error inesperado");
    } finally {
      setLoading(false)
    }
  }

  const onDeleteTodo = async ( id: string ): Promise<boolean> => {
    setLoading(true)
    try {

      const res = await fetch(`${API_URL}/${id}`, { method:'DELETE' })
      if ( !res.ok ) throw new Error("Error al eliminar el todo");

      setTodos( todos => todos.filter( todo => todo.id !== id ))

      return true
    } catch( error: any ) {
      setError(error.message || "Error inesperado");
    } finally {
      setLoading(false)
    }

    return false
  }

  const onUpdateTodo = async ( id: string, updateTodo: UpdateTodo ): Promise<boolean> => {
    setLoading(true)
    try {

      const res = await fetch(`${API_URL}/${id}`, { 
        method:'PUT', 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateTodo) 
      })
      if ( !res.ok ) throw new Error("Error al actualizar el todo");

      const data: {todo: Todo} = await res.json()

      setTodos( todos => todos.map( todo => {
        if ( todo.id === data.todo.id ) {
          return data.todo
        }
        return todo
      }))

      return true
    } catch( error: any ) {
      setError(error.message || "Error inesperado");
    } finally {
      setLoading(false)
    }

    return false
  }

  return {
    todos,
    loading,
    error,
    onGetTodos,
    onGetTodoById,
    onCreateNewTodo,
    onDeleteTodo,
    onUpdateTodo,
  };
};
