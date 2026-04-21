export default function BookList({ books, onEdit, onDelete }) {
  if (!books.length) return <p>Nenhum livro encontrado</p>;

  return (
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Autor</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        {books.map((book) => (
          <tr key={book.id}>
            <td>{book.id}</td>
            <td>{book.title}</td>
            <td>{book.author}</td>

            <td>
              <button onClick={() => onEdit(book)}>Editar</button>
              <button onClick={() => onDelete(book.id)}>
                Excluir
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}