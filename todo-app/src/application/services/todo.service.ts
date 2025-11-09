import { CreateTodo, UpdateTodo } from "../../domain/interfaces/todo.interface";
import { TodoRepository } from "../../domain/repositories/todo.repository";

export class TodoService {

    constructor( private readonly todoRepository: TodoRepository ){}

    public async createTodo( createTodo: CreateTodo ) {
        const todoCreated = await this.todoRepository.saveTodo( createTodo )
        return todoCreated
    }

    public async getTodoById( id: string ) {
        const todo = await this.todoRepository.getTodoById(id)
        return todo
    }

    public async getTodos() {
        return await this.todoRepository.getTodos()
    }

    public async deleteTodoById(id: string) {
        const deleted = await this.todoRepository.deleteTodo(id)
        return deleted
    }

    public async updateTodoById(id: string, todo: UpdateTodo) {
        const updatedTodo = await this.todoRepository.updateTodo( id, todo )
        return updatedTodo
    }

}