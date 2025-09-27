import React, { useEffect, useState } from "react";

function ExploreUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/users");
        const data = await res.json();
        if (res.ok || res.status === 200) {
          setUsers(data);
        } else {
          setError(data.error || "Failed to load users");
        }
      } catch {
        setError("Server error");
      }
    };
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Explore Users</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {users.length > 0 ? (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.username} ({user.email})</li>
          ))}
        </ul>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default ExploreUsers;
