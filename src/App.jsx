import { useEffect, useState } from "react";
import BookForm from "./components/Bookform/bookform.jsx";
import BookList from "./components/Booklist/booklist.jsx";

const STORAGE_KEY = "books";

const App = () => {
  const [books, setBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
      return [];
    }
  });
  const [editBook, setEditBook] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  const addBook = (book) => {
    setBooks((currentBooks) => [...currentBooks, book]);
  };

  const deleteBook = (id) => {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== id));

    if (editBook?.id === id) {
      setEditBook(null);
    }
  };

  const updateBook = (updatedBook) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );
    setEditBook(null);
  };

  return (
    <div className="app">
      <h1>Book Store</h1>
      <p className="subtitle">Simple React CRUD Application</p>

      <BookForm
        key={editBook?.id ?? "new-book"}
        addBook={addBook}
        updateBook={updateBook}
        editBook={editBook}
      />

      <BookList
        books={books}
        deleteBook={deleteBook}
        setEditBook={setEditBook}
      />
    </div>
  );
};

export default App;
