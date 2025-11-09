import { TodoDatasource } from "../../domain/datasources/todo.datasource";
import { Todo } from "../../domain/entities/Todo.entity";
import { CreateTodo, UpdateTodo } from "../../domain/interfaces/todo.interface";
import { TodoRepository } from "../../domain/repositories/todo.repository";

export class TodoRepositoryImpl implements TodoRepository {

    constructor(private readonly todoDatasource: TodoDatasource){}
    
    async saveTodo(createTodo: CreateTodo): Promise<Todo> {
        return await this.todoDatasource.saveTodo( createTodo )
    }
    
    async getTodos(): Promise<Todo[]> {
        return await this.todoDatasource.getTodos();
    }
    
    async getTodoById(id: string): Promise<Todo | null> {
        return await this.todoDatasource.getTodoById(id)
    }
    
    async deleteTodo(id: string): Promise<boolean> {
        return await this.todoDatasource.deleteTodo(id)
    }
    
    async updateTodo(id: string, todo: UpdateTodo): Promise<Todo | null> {
        return await this.todoDatasource.updateTodo(id, todo)
    }

}