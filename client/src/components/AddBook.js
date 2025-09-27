import React, { useState, useEffect } from "react";

function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [shelves, setShelves] = useState([]);
  const [selectedShelf, setSelectedShelf] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/shelves")
      .then((res) => res.json())
      .then((data) => setShelves(data))
      .catch(() => setMessage("Failed to load shelves"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedShelf) {
      setMessage("Please select a shelf");
      return;
    }

    const data = { title, author, year, shelf_id: selectedShelf };

    try {
      const res = await fetch("http://localhost:5000/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();

      if (res.ok) {
        setMessage("Book added successfully!");
        setTitle("");
        setAuthor("");
        setYear("");
        setSelectedShelf("");
      } else {
        setMessage(result.error || "Failed to add book");
      }
    } catch (err) {
      setMessage("Server error");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Add Book</h2>
      {message && <p style={{ color: "red" }}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <br />
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <br />
        <select
          value={selectedShelf}
          onChange={(e) => setSelectedShelf(e.target.value)}
          required
        >
          <option value="">Select Shelf</option>
          {shelves.map((shelf) => (
            <option key={shelf.id} value={shelf.id}>
              {shelf.name}
            </option>
          ))}
        </select>
        <br />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;