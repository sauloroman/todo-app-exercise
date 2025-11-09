import { Router } from "express";
import { TodoService } from "../../application/services/todo.service";
import { TodoController } from "../controllers/todo.controller";
import { MongoTodoDatasource } from "../../infrastructure/datasources/mongo/mongo.todo.datasource";
import { TodoRepositoryImpl } from "../../infrastructure/repositories/todo.repository.impl";
import { PrismaTodoDatasource } from "../../infrastructure/datasources/prisma/prisma.todo.datasource";

export class TodoRoutes {

    public static get routes(): Router {
        const router = Router()

        // const todoDatasourceMongo = new MongoTodoDatasource()
        const todoDatasourcePostgresql = new PrismaTodoDatasource()

        const todoRepository = new TodoRepositoryImpl(todoDatasourcePostgresql)
        const todoService = new TodoService( todoRepository )
        const todoController = new TodoController( todoService )

        router.post('/', todoController.postTodo )
        router.get('/', todoController.getTodos )
        router.get('/:id', todoController.getTodo )
        router.delete('/:id', todoController.deleteTodo )
        router.put('/:id', todoController.putTodo )        

        return router
    }

}