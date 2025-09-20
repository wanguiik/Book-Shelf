// src/components/Users/UserProfile.js
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { getUser, updateUser, getShelves } from '../../services/api';
import { Link } from 'react-router-dom';

function UserProfile() {
  const { currentUser, logout } = useAuth();
  const [user, setUser] = useState(null);
  const [shelves, setShelves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchUserData = useCallback(async () => {
    try {
      const userResponse = await getUser(currentUser.id);
      setUser(userResponse.data);
      setFormData({
        username: userResponse.data.username,
        email: userResponse.data.email || ''
      });
      
      const shelvesResponse = await getShelves(currentUser.id);
      setShelves(shelvesResponse.data);
    } catch (err) {
      console.error('Error fetching user data:', err);
      setError('Failed to load user data');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(currentUser.id, { username: formData.username });
      setUser(prev => ({ ...prev, username: formData.username }));
      setEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error updating profile:', err);
      setError('Failed to update profile');
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="user-profile">
      <div className="profile-header">
        <h2>User Profile</h2>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
      
      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}
      
      <div className="profile-card">
        {editing ? (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled
              />
              <small>Email cannot be changed</small>
            </div>
            
            <div className="form-actions">
              <button type="submit">Save Changes</button>
              <button type="button" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <div className="profile-info">
            <div className="info-item">
              <h3>Username</h3>
              <p>{user.username}</p>
            </div>
            
            <div className="info-item">
              <h3>Email</h3>
              <p>{user.email || 'Not provided'}</p>
            </div>
            
            <div className="info-item">
              <h3>User ID</h3>
              <p>{user.id}</p>
            </div>
            
            <button onClick={() => setEditing(true)} className="edit-btn">Edit Profile</button>
          </div>
        )}
      </div>
      
      <div className="profile-sections">
        <div className="shelves-section">
          <div className="section-header">
            <h3>My Bookshelves</h3>
            <Link to="/shelves" className="view-all-btn">View All</Link>
          </div>
          
          {shelves.length === 0 ? (
            <p>You don't have any shelves yet. <Link to="/shelves">Create your first shelf</Link></p>
          ) : (
            <div className="shelf-preview">
              {shelves.slice(0, 3).map(shelf => (
                <div key={shelf.id} className="shelf-card">
                  <h4>{shelf.name}</h4>
                  <Link to={`/shelves/${shelf.id}`} className="btn">View Books</Link>
                </div>
              ))}
              {shelves.length > 3 && (
                <Link to="/shelves" className="more-link">View all shelves ({shelves.length})</Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserProfile;