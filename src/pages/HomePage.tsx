import { useEffect, useState } from "react";
import { searchBooks } from "../api/booksApi";
import type { Book } from "../types/Book";
import BookCard from "../components/BookCard";

interface Props {
  onSelectBook: (book: Book) => void;
}

function HomePage({ onSelectBook }: Props) {
  const [search, setSearch] =
    useState("harry potter");

  const [books, setBooks] = useState<Book[]>(
    []
  );

  const loadBooks = async () => {  // функция загрузки книг
    const data = await searchBooks(search);
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "10px" }}>
        🔍 Поиск книг
      </h2>

      <input
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="Введите книгу..."
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          marginBottom: "10px",
        }}
      />

      <button
        onClick={loadBooks}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          background: "#fff",
          color: "#000",
          marginBottom: "15px",
        }}
      >
        Найти
      </button>

      {/* NETFLIX SCROLL */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          overflowX: "auto",
          paddingBottom: "10px",
        }}
      >
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onClick={() => onSelectBook(book)}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;




