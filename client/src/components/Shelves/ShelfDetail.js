import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getShelf, getBooks, deleteShelf } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

function ShelfDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shelf, setShelf] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  const fetchShelfData = useCallback(async () => {
    try {
      const shelfResponse = await getShelf(id);
      setShelf(shelfResponse.data);
      
      const booksResponse = await getBooks(id);
      setBooks(booksResponse.data);
    } catch (error) {
      console.error('Error fetching shelf data:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchShelfData();
  }, [fetchShelfData]);

  const handleDeleteShelf = async () => {
    if (window.confirm('Are you sure you want to delete this shelf?')) {
      try {
        await deleteShelf(id);
        navigate('/shelves');
      } catch (error) {
        console.error('Error deleting shelf:', error);
      }
    }
  };

  if (loading) return <div>Loading shelf details...</div>;
  if (!shelf) return <div>Shelf not found</div>;

  return (
    <div className="shelf-detail">
      <div className="shelf-header">
        <h2>{shelf.name}</h2>
        <div className="shelf-actions">
          {shelf.user_id === currentUser.id && (
            <button onClick={handleDeleteShelf} className="delete-btn">Delete Shelf</button>
          )}
          <Link to="/shelves" className="btn">Back to Shelves</Link>
        </div>
      </div>
      
      <div className="books-container">
        <h3>Books</h3>
        {books.length === 0 ? (
          <p>No books in this shelf yet.</p>
        ) : (
          <div className="book-cards">
            {books.map(book => (
              <div key={book.id} className="book-card">
                <h4>{book.title}</h4>
                <p>by {book.author} {book.year && `(${book.year})`}</p>
                <Link to={`/books/${book.id}`} className="btn">View Details</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShelfDetail;