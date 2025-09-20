import React from 'react';

function RatingDisplay({ ratings }) {
  if (!ratings.ratings || ratings.ratings.length === 0) {
    return (
      <div className="rating-display">
        <h4>Rating</h4>
        <div className="no-ratings">
          <p>No ratings yet.</p>
          <p>Be the first to rate this book!</p>
        </div>
      </div>
    );
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);
    
    return (
      <div className="stars">
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="star full">★</span>
        ))}
        {hasHalfStar && <span className="star half">★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="star empty">☆</span>
        ))}
      </div>
    );
  };

  const renderRatingBar = (score) => {
    const count = ratings.ratings.filter(r => r.score === score).length;
    const percentage = (count / ratings.ratings.length) * 100;
    
    return (
      <div key={score} className="rating-bar">
        <span className="score-label">{score} star</span>
        <div className="bar-container">
          <div 
            className="bar-fill" 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <span className="count">{count}</span>
      </div>
    );
  };

  return (
    <div className="rating-display">
      <h4>Rating</h4>
      
      <div className="average-rating">
        <div className="rating-number">
          <span className="rating-value">{ratings.average.toFixed(1)}</span>
          <span className="rating-max">/5</span>
        </div>
        <div className="rating-stars">
          {renderStars(ratings.average)}
        </div>
        <div className="rating-count">
          {ratings.ratings.length} rating{ratings.ratings.length !== 1 ? 's' : ''}
        </div>
      </div>
      
      <div className="rating-breakdown">
        <h5>Rating Breakdown</h5>
        {[5, 4, 3, 2, 1].map(score => renderRatingBar(score))}
      </div>
      
      <div className="individual-ratings">
        <h5>Individual Ratings</h5>
        <div className="ratings-list">
          {ratings.ratings.map(rating => (
            <div key={rating.id} className="rating-item">
              <div className="rating-info">
                <span className="user">User {rating.user_id}</span>
                <div className="rating-score">
                  {renderStars(rating.score)}
                  <span className="score-number">{rating.score}/5</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RatingDisplay;