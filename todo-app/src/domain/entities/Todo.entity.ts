type TodoStatus = 'pending' | 'completed';

interface TodoI {
  id?: number | string;
  title: string;
  description: string;
  status: TodoStatus;
}

export class Todo {

  private readonly id?: number | string;
  private readonly title: string;
  private readonly description: string;
  private readonly status: TodoStatus;

  constructor({ id = '', title, description, status }: TodoI) {
    if (!this.validateId(id)) throw new Error('El ID no es válido');
    if (!this.validateTitle(title)) throw new Error('El título no es válido');
    if (!this.validateDescription(description)) throw new Error('La descripción no es válida');
    if (!this.validateStatus(status)) throw new Error('El estado no es válido');

    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
  }

  private validateId(id: number | string): boolean {
    if ( typeof id === 'number') {
      return Number.isInteger(id) && id > 0
    }

    if ( typeof id === 'string') {
      return id.length > 0 && id !== null
    }

    return false
  }

  private validateTitle(title: string): boolean {
    return typeof title === 'string' && title.trim().length > 0;
  }

  private validateDescription(description: string): boolean {
    return typeof description === 'string' && description.trim().length > 0;
  }

  private validateStatus(status: TodoStatus): boolean {
    return ['pending', 'in_progress', 'completed', 'archived'].includes(status);
  }

  public get getId(): number | string {
    return this.id!;
  }

  public get getTitle(): string {
    return this.title;
  }

  public get getDescription(): string {
    return this.description;
  }

  public get getStatus(): TodoStatus {
    return this.status;
  }
}
