import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getShelves, createShelf } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import ShelfForm from './ShelfForm';

function ShelfList() {
  const [shelves, setShelves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const { currentUser } = useAuth();

  const fetchShelves = useCallback(async () => {
    try {
      const response = await getShelves(currentUser.id);
      setShelves(response.data);
    } catch (error) {
      console.error('Error fetching shelves:', error);
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchShelves();
  }, [fetchShelves]);

  const handleCreateShelf = async (shelfData) => {
    try {
      await createShelf(currentUser.id, shelfData);
      fetchShelves();
      setShowForm(false);
    } catch (error) {
      console.error('Error creating shelf:', error);
    }
  };

  if (loading) return <div>Loading shelves...</div>;

  return (
    <div className="shelf-list">
      <div className="list-header">
        <h2>My Bookshelves</h2>
        <button onClick={() => setShowForm(true)}>New Shelf</button>
      </div>
      
      {showForm && (
        <ShelfForm 
          onSubmit={handleCreateShelf} 
          onCancel={() => setShowForm(false)} 
        />
      )}
      
      {shelves.length === 0 ? (
        <p>No shelves found. Create your first shelf!</p>
      ) : (
        <div className="shelf-cards">
          {shelves.map(shelf => (
            <div key={shelf.id} className="shelf-card">
              <h3>{shelf.name}</h3>
              <Link to={`/shelves/${shelf.id}`} className="btn">View Books</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ShelfList;