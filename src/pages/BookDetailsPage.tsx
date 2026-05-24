import { useEffect, useState } from "react";
import type { Book } from "../types/Book";
import { getBookDetails } from "../api/booksApi";

interface Props {
  book: Book;
  goBack: () => void;
}

function BookDetailsPage({ book, goBack }: Props) {
  const [description, setDescription] =
    useState("Загрузка...");
  const [subjects, setSubjects] = useState<string[]>([]);

  // функция загрузки данных книги
  const loadDetails = async () => {
    const data = await getBookDetails(book.id);
    setDescription(data.description);
    setSubjects(data.subjects);
  };

  useEffect(() => {
    loadDetails();
  }, []);

  return (
    <div style={{ paddingBottom: "30px" }}>
      <button
        onClick={goBack}
        style={{
          marginBottom: "12px",
          padding: "8px 12px",
          borderRadius: "8px",
          border: "none",
          background: "#fff",
          color: "#000",
          cursor: "pointer",
        }}
      >
        ← Назад
      </button>

      {/* 📖 ОБЛОЖКА */}
      {book.cover && (
        <img
          src={book.cover}
          alt={book.title}
          style={{
            width: "100%",
            maxHeight: "420px",
            objectFit: "contain",
            borderRadius: "12px",
            background: "#1e1e1e",
            padding: "10px",
          }}
        />
      )}

      <h2>{book.title}</h2>
      <p style={{ color: "gray" }}>
        Автор: {book.author}
      </p>

      {book.year && <p>Год: {book.year}</p>}

      <h3>Описание</h3>
      <p>{description}</p>

      {/* ⭐ ЖАНРЫ */}
      {subjects.length > 0 && (
        <>
          <h3 style={{ marginTop: "15px" }}>
            Жанры
          </h3>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px",
              marginTop: "8px",
              marginBottom: "20px",
            }}
          >
            {subjects.slice(0, 12).map((s, i) => (
              <span
                key={i}
                style={{
                  background: "#2c2c2c",
                  color: "white",
                  padding: "6px 10px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  border: "1px solid #444",
                  whiteSpace: "nowrap",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default BookDetailsPage;




