import { Request, Response } from "express";
import { TodoService } from "../../application/services/todo.service";
import { CreateTodoValidator } from "../validators/create-todo.validator";
import { UpdateTodoValidator } from "../validators/update-todo.validator";

export class TodoController {

    constructor( private readonly todoService: TodoService){}

    public postTodo = async (req: Request, res: Response) => {
        const [ dto, error ] = CreateTodoValidator.validate(req.body)
        if ( error ) throw new Error(error)
        
        const todo = await this.todoService.createTodo(dto!)
        
        res.status(201).json({
            ok: true,
            msg: 'Todo creado',
            todo
        })
    }

    public getTodo = async (req: Request, res: Response) => {
        const { id } = req.params
        const todo = await this.todoService.getTodoById(id)
        res.status(200).json({
            ok: true,
            msg: 'Todo obtenido',
            todo
        })
    }

    public getTodos = async (_req: Request, res: Response ) => {
        const todos = await this.todoService.getTodos()
        res.status(200).json({
            ok: true,
            msg: 'Todos obtenidos',
            todos
        })
    }

    public deleteTodo = async (req: Request, res: Response ) => {
        const { id } = req.params
        const deleted = await this.todoService.deleteTodoById(id)
        res.status(202).json({
            ok: true,
            msg: 'Todo eliminado',
            deleted
        })
    }

    public putTodo = async (req: Request, res: Response ) => {
        const {id} = req.params
        const [ dto, error ] = UpdateTodoValidator.validate(req.body)
        if ( error ) throw new Error(error)
        
        const updatedTodo = await this.todoService.updateTodoById( id, dto! )

        res.status(200).json({
            ok: true,
            msg: 'Todo actualizado',
            todo: updatedTodo
        })
    }

}