import { useEffect, useState } from 'react';
import type { Todo } from './types';
import { fetchTodos, createTodo, toggleTodo, deleteTodo } from './api';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

export function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setError(null);
        const data = await fetchTodos();
        setTodos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить задачи');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleAdd = async (title: string) => {
    try {
      setError(null);
      const newTodo = await createTodo(title);
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при добавлении');
    }
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      setError(null);
      const updated = await toggleTodo(id, !currentStatus);
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? updated : todo))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при обновлении');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setError(null);
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при удалении');
    }
  };

  return (
    <div className="app">
      <h1>Мои задачи</h1>

      <TodoForm onAdd={handleAdd} />

      {error && <div className="error">{error}</div>}

      {loading ? (
        <p className="hint">Загрузка...</p>
      ) : (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;