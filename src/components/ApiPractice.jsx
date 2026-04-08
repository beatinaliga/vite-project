import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ApiPractice = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(response.data.slice(0, 10)); // Limit to 10 for demo
    } catch {
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
        title,
        body,
        userId: 1,
      });
      setPosts([response.data, ...posts]);
      setTitle('');
      setBody('');
      setMessage('Post created successfully');
    } catch {
      setMessage('Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setBody(post.body);
    setEditingId(post.id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    setMessage('');
    try {
      const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${editingId}`, {
        title,
        body,
        userId: 1,
      });
      setPosts(posts.map(post => post.id === editingId ? response.data : post));
      setTitle('');
      setBody('');
      setEditingId(null);
      setMessage('Post updated successfully');
    } catch {
      setMessage('Failed to update post');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleting(id);
    setMessage('');
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts(posts.filter(post => post.id !== id));
      setMessage('Post deleted successfully');
    } catch {
      setMessage('Failed to delete post');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div>
      <h1>API Practice</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {message && <p>{message}</p>}
      <form onSubmit={editingId ? handleUpdate : handleSubmit}>
        <label>
          Title:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Body:
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </label>
        <br />
        <button type="submit" disabled={submitting || updating}>
          {submitting ? 'Submitting...' : updating ? 'Updating...' : editingId ? 'Update' : 'Submit'}
        </button>
        {editingId && <button onClick={() => { setEditingId(null); setTitle(''); setBody(''); }}>Cancel</button>}
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button onClick={() => handleEdit(post)}>Edit</button>
                <button onClick={() => handleDelete(post.id)} disabled={deleting === post.id}>
                  {deleting === post.id ? 'Deleting...' : 'Delete'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApiPractice;