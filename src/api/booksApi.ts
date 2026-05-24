import type { Book } from "../types/Book";

// Поиск книг (функция поиск книги)
export const searchBooks = async (
  query: string
): Promise<Book[]> => {
  try {

    // запрос к серверу (функция встроенная fetch)
    const response = await fetch(
      `https://openlibrary.org/search.json?q=${query}`
    );

    const data = await response.json();

    return data.docs.slice(0, 20).map((book: any) => ({
      id: book.key,
      title: book.title || "Без названия",
      author:
        book.author_name?.[0] || "Неизвестный автор",

      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : "",

      year: book.first_publish_year,
    }));
  } catch (error) {
    console.error("Ошибка поиска книг", error);
    return [];
  }
};

// детали книги + перевод
export const getBookDetails = async (key: string) => {
  try {
    const response = await fetch(
      `https://openlibrary.org${key}.json`
    );

    const data = await response.json();

    // описание 
    const rawDescription =
      typeof data.description === "string"
        ? data.description
        : data.description?.value ||
          "Описание отсутствует";

    // ограничиваю длину 
    const limitedText =
      rawDescription.length > 400
        ? rawDescription.slice(0, 400) + "..."
        : rawDescription;

    // перевод 
    let finalDescription = limitedText;

    try {
      const translateRes = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
          limitedText
        )}&langpair=en|ru`
      );

      const translateData =
        await translateRes.json();

      if (
        translateData?.responseData
          ?.translatedText
      ) {
        finalDescription =
          translateData.responseData
            .translatedText;
      }
    } catch (error) {
      console.log(
        "Перевод недоступен — показываем оригинал"
      );
    }

    return {
      description: finalDescription,
      subjects: data.subjects || [],
    };
  } catch (error) {
    console.error(
      "Ошибка загрузки деталей книги",
      error
    );

    return {
      description: "Описание отсутствует",
      subjects: [],
    };
  }
};





