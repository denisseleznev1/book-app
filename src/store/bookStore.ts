import { create } from "zustand";
import type { Book } from "../types/Book";

interface BookStore {
  favorites: Book[]; // массив избранных книг
  addFavorite: (book: Book) => void; // функция добавления книг
  removeFavorite: (id: string) => void; // функция удаления книг
}

// функция загрузки
const loadFavorites = (): Book[] => { 
  try {
    const data = localStorage.getItem("favorites");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const useBookStore = create<BookStore>((set, get) => ({
  favorites: loadFavorites(),

  addFavorite: (book) => { // функция добавления
    const updated = [...get().favorites, book];

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );

    set({ favorites: updated });
  },

  removeFavorite: (id) => { // функция удаления
    const updated = get().favorites.filter(
      (b) => b.id !== id
    );

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );

    set({ favorites: updated });
  },
}));




