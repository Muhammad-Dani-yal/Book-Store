import BookCard from "../Bookcard/bookcard.jsx";

const BookList = ({ books, deleteBook, setEditBook }) => {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p className="empty">No books added yet.</p>
      ) : (
        books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            deleteBook={deleteBook}
            setEditBook={setEditBook}
          />
        ))
      )}
    </div>
  );
};

export default BookList;
