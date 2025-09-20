// src/components/Users/UserList.js
import React, { useState, useEffect } from 'react';
import { getUsers } from '../../services/api';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getUsers();
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div>Loading users...</div>;

  return (
    <div className="user-list">
      <h2>All Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="user-cards">
          {users.map(user => (
            <li key={user.id} className="user-card">
              <h3>{user.username}</h3>
              <p>User ID: {user.id}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;