import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, currentStatus: boolean) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={() => onToggle(todo.id, todo.is_done)}
        />
        <span className={todo.is_done ? 'done' : ''}>
          {todo.title}
        </span>
      </label>

      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        Удалить
      </button>
    </li>
  );
}
