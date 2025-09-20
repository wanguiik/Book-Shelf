import React, { useState, useEffect } from 'react';

function ShelfForm({ shelf, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (shelf) {
      setFormData({
        name: shelf.name || ''
      });
    }
  }, [shelf]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate shelf name
    if (!formData.name.trim()) {
      setError('Shelf name is required');
      return;
    }
    
    if (formData.name.trim().length < 2) {
      setError('Shelf name must be at least 2 characters long');
      return;
    }
    
    if (formData.name.trim().length > 50) {
      setError('Shelf name must be less than 50 characters');
      return;
    }
    
    setLoading(true);
    
    try {
      await onSubmit({ name: formData.name.trim() });
      if (!shelf) {
        setFormData({ name: '' });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save shelf');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shelf-form-container">
      <h3>{shelf ? 'Edit Shelf' : 'Create New Shelf'}</h3>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="shelf-form">
        <div className="form-group">
          <label htmlFor="shelf-name">Shelf Name</label>
          <input
            id="shelf-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter shelf name"
            required
            minLength="2"
            maxLength="50"
          />
          <small>
            Shelf name must be 2-50 characters long
          </small>
        </div>
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : (shelf ? 'Update Shelf' : 'Create Shelf')}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ShelfForm;