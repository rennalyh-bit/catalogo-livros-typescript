import { useState } from "react";
import type { FormEvent } from "react";

import { api } from "../services/api";
import type { Book } from "../types/Book";

interface Props {
  loadBooks: () => void;
}

function BookForm({ loadBooks }: Props) {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [status, setStatus] = useState<string>("Não lido");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newBook: Book = {
      title,
      author,
      status,
    };

    try {
      await api.post("", newBook);

      setTitle("");
      setAuthor("");
      setStatus("Não lido");

      loadBooks();
    } catch (error) {
      console.log("Erro ao adicionar livro", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Não lido</option>
        <option>Lido</option>
      </select>

      <button type="submit">
        Adicionar
      </button>
    </form>
  );
}

export default BookForm;