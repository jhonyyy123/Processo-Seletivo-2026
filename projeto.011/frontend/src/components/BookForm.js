import { useEffect, useState } from 'react';

export default function BookForm({ onSubmit, editingBook }) {
  const [form, setForm] = useState({ title: '', author: '' });

  useEffect(() => {
    if (editingBook) {
      setForm(editingBook);
    }
  }, [editingBook]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: '', author: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Título"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="Autor"
        value={form.author}
        onChange={(e) =>
          setForm({ ...form, author: e.target.value })
        }
      />

      <button type="submit">
        {editingBook ? 'Atualizar' : 'Criar'}
      </button>
    </form>
  );
}