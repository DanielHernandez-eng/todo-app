import { type ListOfTodos, type TodoId, type Todo as TodoType } from "../types"; //importaciones de tipos deben usar la palabra type
import { Todo } from "./Todo";

export interface Props {
  //interface para definir que recibirá el componente
  todos: ListOfTodos;

  onToggleCompleteTodo: ({
    id,
    completed,
  }: Pick<TodoType, "id" | "completed">) => void; //to do: exportar esta función a types para reutilizarla
  onRemoveTodo: ({ id }: TodoId) => void;
}

export const Todos: React.FC<Props> = ({
  todos,
  onRemoveTodo,
  onToggleCompleteTodo,
}) => {
  //<Props> indicamos que estaremos pasando props genéricas y es la manera adecuada de tipar en react las props
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={todo.completed ? "completed" : ""}>
          <Todo
            key={todo.id}
            id={todo.id}
            title={todo.title}
            completed={todo.completed}
            onToggleCompleteTodo={onToggleCompleteTodo}
            onRemoveTodo={onRemoveTodo}
          />
        </li>
      ))}
    </ul>
  );
};
