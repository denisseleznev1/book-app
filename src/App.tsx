import { useState } from "react";
import HomePage from "./pages/HomePage";
import FavoritesPage from "./pages/FavoritesPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import type { Book } from "./types/Book";

function App() {
  const [page, setPage] = useState<
    "home" | "favorites" | "details"
  >("home");

  const [selectedBook, setSelectedBook] =
    useState<Book | null>(null);

  const openBook = (book: Book) => { // функция открытия книг
    setSelectedBook(book);
    setPage("details");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#121212",
        color: "white",
        padding: "10px",
      }}
    >
      {/* NAVIGATION */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "15px",
        }}
      >
        <button
          onClick={() => setPage("home")}
          style={{
            flex: 1,
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            background:
              page === "home" ? "white" : "#333",
            color:
              page === "home" ? "black" : "white",
          }}
        >
          Главная
        </button>

        <button
          onClick={() => setPage("favorites")}
          style={{
            flex: 1,
            padding: "10px",
            border: "none",
            borderRadius: "8px",
            background:
              page === "favorites"
                ? "white"
                : "#333",
            color:
              page === "favorites"
                ? "black"
                : "white",
          }}
        >
          Избранное
        </button>
      </div>

      {/* PAGES */}
      {page === "home" && (
        <HomePage onSelectBook={openBook} />
      )}

      {page === "favorites" && (
        <FavoritesPage onSelectBook={openBook} />
      )}

      {page === "details" &&
        selectedBook && (
          <BookDetailsPage
            book={selectedBook}
            goBack={() => setPage("home")}
          />
        )}
    </div>
  );
}

export default App;



