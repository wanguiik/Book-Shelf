import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Bookshelf from "./components/Bookshelf";
import Navbar from "./components/Navbar";
import MyShelves from "./components/MyShelves";
import ExploreUsers from "./components/ExploreUsers";
import AddBook from "./components/AddBook";
function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route 
          path="/" 
          element={user ? <Navigate to="/bookshelf" /> : <Navigate to="/login" />} 
        />

      <Route 
          path="/bookshelf" 
          element={user ? <Bookshelf user={user} /> : <Navigate to="/login" />} 
       />

        <Route 
          path="/register" 
          element={user ? <Navigate to="/bookshelf" /> : <Register setUser={setUser} />} 
        />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/bookshelf" /> : <Login setUser={setUser} />} 
        />
        <Route 
          path="/bookshelf" 
          element={user ? <Bookshelf user={user} /> : <Navigate to="/login" />} 
        />
         <Route path="/myshelves" element={<MyShelves />} />
         <Route path="/explore" element={<ExploreUsers />} />
          <Route path="/addbook" element={<AddBook />} />
      </Routes>
    </Router>
  );
}

export default App;