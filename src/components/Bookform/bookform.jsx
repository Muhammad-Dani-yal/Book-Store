import { useState } from "react";

const BookForm = ({ addBook, updateBook, editBook }) => {
  const [title, setTitle] = useState(editBook?.title ?? "");
  const [author, setAuthor] = useState(editBook?.author ?? "");
  const [price, setPrice] = useState(editBook?.price ?? "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();
    const trimmedPrice = price.trim();

    if (!trimmedTitle || !trimmedAuthor || !trimmedPrice) {
      alert("Please fill all fields");
      return;
    }

    const bookData = {
      id: editBook ? editBook.id : Date.now(),
      title: trimmedTitle,
      author: trimmedAuthor,
      price: trimmedPrice,
    };

    if (editBook) {
      updateBook(bookData);
    } else {
      addBook(bookData);
    }

    setTitle("");
    setAuthor("");
    setPrice("");
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">
        {editBook ? "Update Book" : "Add Book"}
      </button>
    </form>
  );
};

export default BookForm;
