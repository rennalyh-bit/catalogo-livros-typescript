import { useEffect, useState } from "react";
import { api } from "./services/api";
import type { Book } from "./types/Book";

import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

import "./index.css";

function App() {
  const [books, setBooks] = useState<Book[]>([]);

  const loadBooks = async () => {
    try {
      const response = await api.get("");
      setBooks(response.data);
    } catch (error) {
      console.log("Erro ao buscar livros", error);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="container">
      <h1>Catálogo de Livros</h1>

      <BookForm loadBooks={loadBooks} />

      <BookList
        books={books}
        loadBooks={loadBooks}
      />
    </div>
  );
}

export default App;