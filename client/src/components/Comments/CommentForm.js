import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { addComment } from '../../services/api';

function CommentForm({ bookId, onCommentAdded }) {
  const [body, setBody] = useState('');
  const { currentUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addComment(bookId, { body, user_id: currentUser.id });
      setBody('');
      onCommentAdded();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  return (
    <div className="comment-form">
      <h4>Add a Comment</h4>
      <form onSubmit={handleSubmit}>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your comment here..."
          required
        />
        <button type="submit">Post Comment</button>
      </form>
    </div>
  );
}

export default CommentForm;