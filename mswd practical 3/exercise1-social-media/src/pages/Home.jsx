const Home = () => {
  const stories = [
    { id: 1, name: 'Alex', emoji: '😎', grad: 'grad-1' },
    { id: 2, name: 'Mia', emoji: '🌸', grad: 'grad-2' },
    { id: 3, name: 'Jake', emoji: '🎵', grad: 'grad-3' },
    { id: 4, name: 'Sara', emoji: '🦋', grad: 'grad-4' },
    { id: 5, name: 'Leo', emoji: '🔥', grad: 'grad-5' },
    { id: 6, name: 'Zoe', emoji: '⭐', grad: 'grad-1' },
    { id: 7, name: 'Noah', emoji: '🎮', grad: 'grad-2' },
  ];

  const feedPosts = [
    {
      id: 1,
      author: 'Alex Rivera',
      emoji: '😎',
      grad: 'grad-1',
      time: '2 minutes ago',
      content: 'Just wrapped up an amazing photoshoot at the golden hour! The colors were absolutely breathtaking. 🌅',
      likes: 142,
      comments: 38,
      hasImage: true,
      imgEmoji: '🌅',
    },
    {
      id: 2,
      author: 'Mia Chen',
      emoji: '🌸',
      grad: 'grad-2',
      time: '15 minutes ago',
      content: 'Started learning guitar today! It\'s harder than I thought but so rewarding. Day 1 of my music journey 🎸✨',
      likes: 89,
      comments: 24,
      hasImage: false,
    },
  ];

  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">✨ Welcome Back</div>
        <h1 className="page-title">
          Your <span className="gradient-text">Social</span> World
        </h1>
        <p className="page-subtitle">Stay connected with people who matter most to you.</p>
      </div>

      <div className="stats-row">
        {[
          { icon: '👥', value: '1.2K', label: 'Friends', grad: 'grad-1' },
          { icon: '📝', value: '386', label: 'Posts', grad: 'grad-2' },
          { icon: '💬', value: '47', label: 'Messages', grad: 'grad-3' },
          { icon: '❤️', value: '9.4K', label: 'Total Likes', grad: 'grad-4' },
        ].map((s) => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.grad}`}>{s.icon}</div>
            <div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="section-title">Stories</div>
      <div className="stories-row">
        {stories.map((s) => (
          <div key={s.id} className="story">
            <div className="story-ring">
              <div className={`story-inner`}>{s.emoji}</div>
            </div>
            <span className="story-name">{s.name}</span>
          </div>
        ))}
      </div>

      <div className="section-title">Your Feed</div>
      {feedPosts.map((post) => (
        <div key={post.id} className="post-card">
          <div className="post-header">
            <div className={`post-avatar ${post.grad}`}>{post.emoji}</div>
            <div>
              <div className="post-author">{post.author}</div>
              <div className="post-time">{post.time}</div>
            </div>
          </div>
          <p className="post-content">{post.content}</p>
          {post.hasImage && (
            <div className="post-image">{post.imgEmoji}</div>
          )}
          <div className="post-actions">
            <button className="post-action-btn">❤️ {post.likes}</button>
            <button className="post-action-btn">💬 {post.comments}</button>
            <button className="post-action-btn">🔗 Share</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
