import { useState } from 'react';

const initialPosts = [
  {
    id: 1, author: 'Alex Rivera', emoji: '😎', grad: 'grad-1', time: '5 min ago',
    content: 'Just wrapped up an amazing photoshoot at golden hour! 🌅',
    likes: 142, comments: 38, hasImage: true, imgEmoji: '🌅', liked: false,
  },
  {
    id: 2, author: 'Mia Chen', emoji: '🌸', grad: 'grad-2', time: '20 min ago',
    content: 'Started learning guitar today! Day 1 of my music journey 🎸✨ So excited!',
    likes: 89, comments: 24, hasImage: false, liked: false,
  },
  {
    id: 3, author: 'Jake Morrison', emoji: '🎮', grad: 'grad-3', time: '1 hr ago',
    content: 'Finally finished my latest game project! Three months of late nights and coffee paid off 🎮🚀',
    likes: 231, comments: 67, hasImage: true, imgEmoji: '🎮', liked: false,
  },
  {
    id: 4, author: 'Sara Kim', emoji: '🦋', grad: 'grad-4', time: '3 hr ago',
    content: 'New collection launch coming soon! Can\'t wait to share what I\'ve been working on 🦋✨',
    likes: 374, comments: 89, hasImage: true, imgEmoji: '🦋', liked: false,
  },
];

const Posts = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const handlePost = () => {
    if (!newPost.trim()) return;
    setPosts((prev) => [
      {
        id: Date.now(), author: 'You', emoji: '🧑', grad: 'grad-5', time: 'Just now',
        content: newPost, likes: 0, comments: 0, hasImage: false, liked: false,
      },
      ...prev,
    ]);
    setNewPost('');
  };

  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">📝 Feed</div>
        <h1 className="page-title">Explore <span className="gradient-text">Posts</span></h1>
        <p className="page-subtitle">Share your moments and inspire others around you.</p>
      </div>

      {/* Create Post */}
      <div className="post-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <div className="post-avatar grad-5">🧑</div>
          <div style={{ flex: 1 }}>
            <textarea
              placeholder="What's on your mind?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              style={{
                width: '100%', background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                borderRadius: '12px', padding: '0.75rem 1rem', color: 'var(--text-primary)',
                fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', resize: 'none', outline: 'none',
                minHeight: '80px',
              }}
            />
            <button className="card-btn btn-primary" style={{ marginTop: '0.75rem' }} onClick={handlePost}>
              🚀 Post
            </button>
          </div>
        </div>
      </div>

      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-header">
            <div className={`post-avatar ${post.grad}`}>{post.emoji}</div>
            <div>
              <div className="post-author">{post.author}</div>
              <div className="post-time">{post.time}</div>
            </div>
          </div>
          <p className="post-content">{post.content}</p>
          {post.hasImage && <div className="post-image">{post.imgEmoji}</div>}
          <div className="post-actions">
            <button
              className="post-action-btn"
              onClick={() => toggleLike(post.id)}
              style={{ color: post.liked ? 'var(--accent-pink)' : undefined }}
            >
              {post.liked ? '❤️' : '🤍'} {post.likes}
            </button>
            <button className="post-action-btn">💬 {post.comments}</button>
            <button className="post-action-btn">🔗 Share</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Posts;
