const BookCard = ({ book, deleteBook, setEditBook }) => {
  return (
    <div className="book-card">
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <h3>${book.price}</h3>

      <div className="buttons">
        <button className="edit" onClick={() => setEditBook(book)}>
          Edit
        </button>

        <button className="delete" onClick={() => deleteBook(book.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default BookCard;