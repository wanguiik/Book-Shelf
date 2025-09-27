import React, { useEffect, useState } from "react";

function MyShelves() {
  const [shelves, setShelves] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShelves = async () => {
      try {
        const res = await fetch("http://localhost:5000/shelves");
        const data = await res.json();
        if (res.ok || res.status === 200) {
          setShelves(data);
        } else {
          setError(data.error || "Failed to load shelves");
        }
      } catch {
        setError("Server error");
      }
    };
    fetchShelves();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>My Shelves</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {shelves.length > 0 ? (
        <ul>
          {shelves.map((shelf) => (
            <li key={shelf.id}>{shelf.name}</li>
          ))}
        </ul>
      ) : (
        <p>No shelves found.</p>
      )}
    </div>
  );
}

export default MyShelves;
