import { CreateTodo } from "../../domain/interfaces/todo.interface";

export class CreateTodoValidator {

    public static validate(input: any): [CreateTodo?, string?] {

        if ( input.title.trim().length === 0 || input.title === null ) {
            return [undefined, "El titulo del todo es obligatorio"]
        }

        if ( input.description.trim().length === 0 || input.description === null ) {
            return [undefined, "La descripcion del todo es obligatorio"]
        }

        return [{ 
            title: input.title.trim(), 
            description: input.description.trim(),
        }]
    }

}