import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { explore } from '../../services/api';

function ExplorePage() {
  const [shelves, setShelves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExploreData();
  }, []);

  const fetchExploreData = async () => {
    try {
      const response = await explore();
      setShelves(response.data);
    } catch (error) {
      console.error('Error fetching explore data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading explore page...</div>;

  return (
    <div className="explore-page">
      <h2>Explore Bookshelves</h2>
      
      {shelves.length === 0 ? (
        <p>No public shelves available.</p>
      ) : (
        <div className="shelf-cards">
          {shelves.map(shelf => (
            <div key={shelf.shelf_id} className="shelf-card">
              <h3>{shelf.shelf_name}</h3>
              <p>By User {shelf.user_id}</p>
              
              <div className="book-preview">
                <h4>Books:</h4>
                <ul>
                  {shelf.books.slice(0, 3).map(book => (
                    <li key={book.id}>{book.title}</li>
                  ))}
                  {shelf.books.length > 3 && <li>...and {shelf.books.length - 3} more</li>}
                </ul>
              </div>
              
              <Link to={`/shelves/${shelf.shelf_id}`} className="btn">View Shelf</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExplorePage;