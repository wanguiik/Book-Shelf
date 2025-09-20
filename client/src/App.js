import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Logout from './components/Auth/Logout';
import UserProfile from './components/Users/UserProfile';
import UserList from './components/Users/UserList';
import ShelfList from './components/Shelves/ShelfList';
import ShelfForm from './components/Shelves/ShelfForm';
import ShelfDetail from './components/Shelves/ShelfDetail';
import BookDetail from './components/Books/BookDetail';
import ExplorePage from './components/Explore/ExplorePage';
import AdminDashboard from './components/Admin/AdminDashboard';
import RatingDisplay from './components/Ratings/RatingDisplay';
import RatingForm from './components/Ratings/RatingForm';
import Ratings from './components/Ratings/Ratings'
import CommentForm from './components/Comments/CommentForm';
import CommentsList from './components/Comments/CommentList';
import './App.css';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

function AdminRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser && currentUser.role === 'admin' ? children : <Navigate to="/" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<Navigate to="/shelves" />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/logout" element={<Logout />} />
              
              <Route path="/profile" element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              } />
              
              <Route path="/users" element={
                <ProtectedRoute>
                  <UserList />
                </ProtectedRoute>
              } />
              
              <Route path="/shelves" element={
                <ProtectedRoute>
                  <ShelfList />
                </ProtectedRoute>
              } />
              
              <Route path="/shelves/:id" element={
                <ProtectedRoute>
                  <ShelfDetail />
                </ProtectedRoute>
              } />
              
              <Route path="/books/:id" element={
                <ProtectedRoute>
                  <BookDetail />
                </ProtectedRoute>
              } />
              
              <Route path="/explore" element={<ExplorePage />} />
              
              <Route path="/admin" element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;