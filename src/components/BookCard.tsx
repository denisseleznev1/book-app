import type { Book } from "../types/Book";
import { useBookStore } from "../store/bookStore";

interface Props {
  book: Book;
  onClick?: () => void;
}

function BookCard({ book, onClick }: Props) {
  const favorites = useBookStore((state) => state.favorites);
  const addFavorite = useBookStore((state) => state.addFavorite);
  const removeFavorite = useBookStore((state) => state.removeFavorite);

  const isFavorite = favorites.some((b) => b.id === book.id);

  // функция переключения избранного
  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isFavorite) {
      removeFavorite(book.id);
    } else {
      addFavorite(book);
    }
  };

  return (
    <div
      onClick={onClick}
      style={{
        minWidth: "140px",
        width: "140px",
        flexShrink: 0,
        borderRadius: "14px",
        overflow: "hidden",
        background: "#1e1e1e",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        position: "relative",
      }}
    >
      {/* КАРТИНКА */}
      <div style={{ height: "200px" }}>
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              background: "#333",
            }}
          >
            No image
          </div>
        )}
      </div>

      {/* ИНФО */}
      <div style={{ padding: "8px" }}>
        <div
          style={{
            fontSize: "12px",
            fontWeight: "bold",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {book.title}
        </div>

        <div
          style={{
            fontSize: "10px",
            color: "#aaa",
            marginTop: "2px",
          }}
        >
          {book.author}
        </div>
      </div>

      {/* ❤️ */}
      <button
        onClick={toggleFavorite}
        style={{
          position: "absolute",
          top: "8px",
          right: "8px",
          border: "none",
          borderRadius: "50%",
          width: "28px",
          height: "28px",
          background: isFavorite
            ? "crimson"
            : "rgba(0,0,0,0.6)",
          color: "white",
          fontSize: "12px",
          cursor: "pointer",
        }}
      >
        ♥
      </button>
    </div>
  );
}

export default BookCard;


