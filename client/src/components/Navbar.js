import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, setUser }) {
  const handleLogout = () => {
    setUser(null);
  };

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc", marginBottom: "1rem" }}>
      <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
      {!user && <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>}
      {!user && <Link to="/register" style={{ marginRight: "10px" }}>Register</Link>}
      {user && <Link to="/myshelves" style={{ marginRight: "10px" }}>My Shelves</Link>}
      {user && <Link to="/addbook" style={{ marginRight: "10px" }}>Add Book</Link>}
      {user && <Link to="/explore" style={{ marginRight: "10px" }}>Explore Users</Link>}
      {user && (
        <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
