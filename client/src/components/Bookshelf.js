import React, { useEffect, useState } from "react";

function Bookshelf() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingBookId, setEditingBookId] = useState(null);
  const [editData, setEditData] = useState({ title: "", author: "", year: "" });

  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:5000/books");
      const data = await res.json();
      if (res.ok && data.success) {
        setBooks(data.books);
      } else {
        setError(data.error || "Failed to fetch books");
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      const res = await fetch(`http://localhost:5000/books/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBooks(books.filter((book) => book.id !== id));
      } else {
        alert(data.error || "Failed to delete book");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  const startEdit = (book) => {
    setEditingBookId(book.id);
    setEditData({ title: book.title, author: book.author, year: book.year || "" });
  };

  const cancelEdit = () => {
    setEditingBookId(null);
    setEditData({ title: "", author: "", year: "" });
  };

  const saveEdit = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setBooks(books.map((b) => (b.id === id ? data.book : b)));
        cancelEdit();
      } else {
        alert(data.error || "Failed to update book");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Bookshelf 📚</h2>
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id} style={{ marginBottom: "1rem" }}>
              {editingBookId === book.id ? (
                <>
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                  <input
                    type="text"
                    value={editData.author}
                    onChange={(e) => setEditData({ ...editData, author: e.target.value })}
                  />
                  <input
                    type="text"
                    value={editData.year}
                    onChange={(e) => setEditData({ ...editData, year: e.target.value })}
                  />
                  <button onClick={() => saveEdit(book.id)}>Save</button>
                  <button onClick={cancelEdit} style={{ marginLeft: "0.5rem" }}>Cancel</button>
                </>
              ) : (
                <>
                  <strong>{book.title}</strong> by {book.author} {book.year && `(${book.year})`}
                  <button
                    onClick={() => startEdit(book)}
                    style={{ marginLeft: "1rem", color: "white", background: "blue", border: "none", padding: "0.3rem 0.6rem", cursor: "pointer" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteBook(book.id)}
                    style={{ marginLeft: "0.5rem", color: "white", background: "red", border: "none", padding: "0.3rem 0.6rem", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Bookshelf;