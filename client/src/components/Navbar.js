import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">📚 Book Club</Link>
      </div>
      
      <div className="navbar-links">
        <Link to="/explore">Explore</Link>
        
        {currentUser ? (
          <>
            <Link to="/shelves">My Shelves</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/logout" onClick={(e) => {
              e.preventDefault();
              logout();
            }}>Logout</Link>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;