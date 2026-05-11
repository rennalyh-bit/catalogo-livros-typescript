import { api } from "../services/api";
import type { Book } from "../types/Book";

interface Props {
  book: Book;
  loadBooks: () => void;
}

function BookItem({ book, loadBooks }: Props) {
  const removeBook = async () => {
    try {
      await api.delete(`/${book.id}`);
      loadBooks();
    } catch (error) {
      console.log("Erro ao remover livro", error);
    }
  };

  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>Autor: {book.author}</p>

      <p>Status: {book.status}</p>

      <button onClick={removeBook}>
        Remover
      </button>
    </div>
  );
}

export default BookItem;