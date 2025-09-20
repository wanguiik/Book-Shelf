import React, { useEffect, useState } from "react";

function CommentsList({ bookId }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/books/${bookId}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data));
  }, [bookId]);

  return (
    <div>
      <h3>Comments</h3>
      {comments.map((c) => (
        <div key={c.id} className="comment">
          <strong>User {c.user_id}:</strong> {c.body}
        </div>
      ))}
    </div>
  );
}

export default CommentsList;