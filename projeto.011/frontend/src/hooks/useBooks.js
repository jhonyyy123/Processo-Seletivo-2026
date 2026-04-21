import { useEffect, useState } from 'react';
import api from '../services/api';

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/books');
      setBooks(res.data);
      setError('');
    } catch {
      setError('Erro ao carregar');
    } finally {
      setLoading(false);
    }
  };

  const createBook = async (data) => {
    await api.post('/books', data);
    fetchBooks();
  };

  const updateBook = async (id, data) => {
    await api.put(`/books/${id}`, data);
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await api.delete(`/books/${id}`);
    fetchBooks();
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return {
    books,
    loading,
    error,
    createBook,
    updateBook,
    deleteBook
  };
}