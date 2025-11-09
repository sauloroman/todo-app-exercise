import { Todo } from "../entities/Todo.entity";
import { CreateTodo, UpdateTodo } from "../interfaces/todo.interface";

export abstract class TodoRepository {
    abstract saveTodo( createTodo: CreateTodo ): Promise<Todo>
    abstract getTodos(): Promise<Todo[]> 
    abstract getTodoById( id: string ): Promise<Todo | null> 
    abstract deleteTodo( id: string ): Promise<boolean>
    abstract updateTodo( id: string, todo: UpdateTodo ): Promise<Todo | null> 
}