export interface CreateTodo {
  title: string;
  description: string;
}

export interface UpdateTodo {
  title?: string,
  description?: string,
  status?: 'pending' | 'completed'
}

export interface Todo {
    id: string,
    title: string,
    description: string,
    status: string
}