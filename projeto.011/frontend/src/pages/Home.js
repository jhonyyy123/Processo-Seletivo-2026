import { useState } from 'react';
import { useBooks } from '../hooks/useBooks';
import BookForm from '../components/BookForm';
import BookList from '../components/BookList';

export default function Home() {
  const {
    books,
    loading,
    error,
    createBook,
    updateBook,
    deleteBook
  } = useBooks();

  const [editingBook, setEditingBook] = useState(null);

  const handleSubmit = (data) => {
    if (editingBook) {
      updateBook(editingBook.id, data);
      setEditingBook(null);
    } else {
      createBook(data);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Biblioteca</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <BookForm
        onSubmit={handleSubmit}
        editingBook={editingBook}
      />

      <hr />

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <BookList
          books={books}
          onEdit={setEditingBook}
          onDelete={deleteBook}
        />
      )}
    </div>
  );
}   