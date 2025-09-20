import React, { useEffect, useState } from "react";

function Rating({ bookId, userId }) {
  const [ratings, setRatings] = useState([]);
  const [average, setAverage] = useState(null);

  useEffect(() => {
    apiFetch(`/books/${bookId}/ratings`).then((data) => {
      setRatings(data.ratings);
      setAverage(data.average);
    });
  }, [bookId]);

  const handleRate = async (score) => {
    await apiFetch(`/books/${bookId}/ratings`, {
      method: "POST",
      body: JSON.stringify({ score, user_id: userId }),
    });
    const updated = await apiFetch(`/books/${bookId}/ratings`);
    setRatings(updated.ratings);
    setAverage(updated.average);
  };

  return (
    <div>
      <p>Average Rating: {average ?? "No ratings yet"}</p>
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} onClick={() => handleRate(s)}>{s}⭐</button>
      ))}
    </div>
  );
}

export default Rating;