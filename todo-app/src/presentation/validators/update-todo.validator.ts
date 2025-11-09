import { UpdateTodo } from "../../domain/interfaces/todo.interface";

export class UpdateTodoValidator {

    public static validate(input: any): [UpdateTodo?, string?] {

        if (!input || typeof input !== "object") {
            return [undefined, "Los datos proporcionados no son válidos"];
        }

        if (!input.title && !input.description && !input.status) {
            return [undefined, "Debe proporcionar al menos un campo para actualizar (title o description)"];
        }

        const updateTodo: UpdateTodo = {};

        if (input.title !== undefined) {
            if (typeof input.title !== "string" || input.title.trim().length === 0) {
                return [undefined, "El título no puede estar vacío"];
            }
            updateTodo.title = input.title.trim();
        }

        if (input.description !== undefined) {
            if (typeof input.description !== "string" || input.description.trim().length === 0) {
                return [undefined, "La descripción no puede estar vacía"];
            }
            updateTodo.description = input.description.trim();
        }

        if (input.status !== undefined) {
            const validStatuses = ["pending", "completed"];
            if (!validStatuses.includes(input.status)) {
                return [undefined, "El estado debe ser 'pending' o 'completed'"];
            }
            updateTodo.status = input.status;
        }

        return [updateTodo];
    }

}
