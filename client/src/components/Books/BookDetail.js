import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBook, getComments, getRatings } from '../../services/api';
import CommentList from '../Comments/CommentList';
import CommentForm from '../Comments/CommentForm';
import RatingDisplay from '../Ratings/RatingDisplay';
import RatingForm from '../Ratings/RatingForm';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [comments, setComments] = useState([]);
  const [ratings, setRatings] = useState({ average: null, ratings: [] });
  const [loading, setLoading] = useState(true);

  const fetchBookData = useCallback(async () => {
    try {
      const bookResponse = await getBook(id);
      setBook(bookResponse.data);
      
      const commentsResponse = await getComments(id);
      setComments(commentsResponse.data);
      
      const ratingsResponse = await getRatings(id);
      setRatings(ratingsResponse.data);
    } catch (error) {
      console.error('Error fetching book data:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBookData();
  }, [fetchBookData]);

  if (loading) return <div>Loading book details...</div>;
  if (!book) return <div>Book not found</div>;

  return (
    <div className="book-detail">
      <div className="book-header">
        <h2>{book.title}</h2>
        <p>by {book.author} {book.year && `(${book.year})`}</p>
        <Link to={`/shelves/${book.shelf_id}`} className="btn">Back to Shelf</Link>
      </div>
      
      <div className="book-content">
        <div className="book-ratings">
          <RatingDisplay ratings={ratings} />
          <RatingForm bookId={id} onRatingAdded={fetchBookData} />
        </div>
        
        <div className="book-comments">
          <CommentList comments={comments} onCommentDeleted={fetchBookData} />
          <CommentForm bookId={id} onCommentAdded={fetchBookData} />
        </div>
      </div>
    </div>
  );
}

export default BookDetail;