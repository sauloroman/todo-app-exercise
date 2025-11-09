import { useTodos } from '@/hooks/useTodos';
import React, { createContext, useContext } from 'react';

export const TodosContext = createContext<ReturnType<typeof useTodos> | null>(null);

interface Props {
    children: React.ReactNode
}

export const TodoProvider = ({ children }: Props) => {
  const todosState = useTodos();
  return (
    <TodosContext.Provider value={todosState}>
      {children}
    </TodosContext.Provider>
  );
}

export const useTodosContext = () => {
  const context = useContext(TodosContext);
  if (!context) {
    throw new Error('useTodosContext debe usarse dentro de TodosProvider');
  }
  return context;
};