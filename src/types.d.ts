import type { TODO_FILTERS } from "./consts";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

//sirve para indicar de manera individual el tipo de un dato, de manera que te permita cambiarlo de forma mas fácil en un futuro
export type TodoId = Pick<Todo, "id">;
//export type TodoId =Omit<Todo, 'completed' | 'title'> otra manera de extraer un solo tipo
export type TodoTitle = Pick<Todo, "title">;
export type TodoCompleted = Pick<Todo, "completed">;

export type ListOfTodos = Todo[];

export type FilterValue = (typeof TODO_FILTERS)[keyof typeof TODO_FILTERS];
