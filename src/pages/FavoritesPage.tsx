import { useBookStore } from "../store/bookStore";
import BookCard from "../components/BookCard";
import type { Book } from "../types/Book";

interface Props {
  onSelectBook: (book: Book) => void;  // функция выбора книги
}

function FavoritesPage({ onSelectBook }: Props) {
  const favorites = useBookStore((state) => state.favorites);

  return (
    <div>
      <h1>Избранное ⭐</h1>

      {favorites.length === 0 ? (
        <p>Нет сохранённых книг</p>
      ) : (
        favorites.map((book) => (
          <div
            key={book.id}
            onClick={() => onSelectBook(book)}
            style={{ cursor: "pointer" }}
          >
            <BookCard book={book} />
          </div>
        ))
      )}
    </div>
  );
}

export default FavoritesPage;





