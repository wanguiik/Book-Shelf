import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { addRating } from '../../services/api';

function RatingForm({ bookId, onRatingAdded }) {
  const [score, setScore] = useState(0);
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addRating(bookId, { score, user_id: currentUser.id });
      setScore(0);
      onRatingAdded();
    } catch (error) {
      console.error('Error adding rating:', error);
    }
  };

  return (
    <div className="rating-form">
      <h4>Rate this Book</h4>
      <form onSubmit={handleSubmit}>
        <select value={score} onChange={(e) => setScore(parseInt(e.target.value))}>
          <option value="0">Select Rating</option>
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
        <button type="submit" disabled={score === 0}>Submit Rating</button>
      </form>
    </div>
  );
}

export default RatingForm;