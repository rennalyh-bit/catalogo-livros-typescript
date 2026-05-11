import type { Book } from "../types/Book";
import BookItem from "./BookItem";

interface Props {
  books: Book[];
  loadBooks: () => void;
}

function BookList({ books, loadBooks }: Props) {
  return (
    <div>
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          loadBooks={loadBooks}
        />
      ))}
    </div>
  );
}

export default BookList;