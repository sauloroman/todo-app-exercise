import { PrismaClient } from "../../../../generated/prisma";
import { TodoDatasource } from "../../../domain/datasources/todo.datasource";
import { Todo } from "../../../domain/entities/Todo.entity";
import { CreateTodo, UpdateTodo } from "../../../domain/interfaces/todo.interface";

const prismaClient = new PrismaClient()

export class PrismaTodoDatasource implements TodoDatasource {

    async saveTodo(createTodo: CreateTodo): Promise<Todo> {
        try {
            const todo = await prismaClient.todo.create({ data: createTodo })
            return this.toDomain(todo)
        } catch (error) {
            throw new Error(`Error al crear el todo ${error}`)
        }
    }

    async getTodos(): Promise<Todo[]> {
        try {
            const todos = await prismaClient.todo.findMany()
            return todos.map(this.toDomain)
        } catch (error) {
            throw new Error(`Error al obtener los todos ${error}`)
        }
    }

    async getTodoById(id: string): Promise<Todo | null> {
        try {
            const todo = await prismaClient.todo.findUnique({ where: { id: +id }})
            if ( !todo ) return null
            return this.toDomain(todo)
        } catch (error) {
            throw new Error(`Error al obtener el todo ${error}`)
        }
    }

    async deleteTodo(id: string): Promise<boolean> {
        try {
            await prismaClient.todo.delete({ where: { id: +id }})
            return true
        } catch (error) {
            throw new Error(`Error al eliminar el todo ${error}`)
        }
    }

    async updateTodo(id: string, todo: UpdateTodo): Promise<Todo> {
        try {
            const todoUpdated = await prismaClient.todo.update({ where: { id: +id }, data: todo })
            return this.toDomain(todoUpdated)
        } catch (error) {
            throw new Error(`Error al actualizar el todo ${error}`)
        }
    }

    private toDomain(obj: { [key: string]: any }): Todo {
        const { id, _id, title, description, status } = obj
        return new Todo({ id, title, description, status });
    }

}