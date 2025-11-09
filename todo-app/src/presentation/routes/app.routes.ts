import { Router } from "express";
import { TodoRoutes } from "./todo.routes";

export class AppRouter {

    public static get routes(): Router {
        const router = Router()

        router.use('/api/todo', TodoRoutes.routes)

        return router
    }

}