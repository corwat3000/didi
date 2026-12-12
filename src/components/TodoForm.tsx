import { useState, type FormEvent } from 'react';

interface TodoFormProps {
  onAdd: (title: string) => Promise<void>;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    setIsSending(true);
    try {
      await onAdd(cleanTitle);
      setTitle('');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="Новая задача..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isSending}
      />
      <button type="submit" disabled={isSending || !title.trim()}>
        {isSending ? '...' : 'Добавить'}
      </button>
    </form>
  );
}
