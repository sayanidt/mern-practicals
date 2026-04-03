import { useState } from 'react';

const friendsData = [
  { id: 1, name: 'Alex Rivera', emoji: '😎', grad: 'grad-1', mutual: 14, status: 'Guitar & Photography' },
  { id: 2, name: 'Mia Chen', emoji: '🌸', grad: 'grad-2', mutual: 9, status: 'Art & Travel' },
  { id: 3, name: 'Jake Morrison', emoji: '🎮', grad: 'grad-3', mutual: 21, status: 'Gaming & Tech' },
  { id: 4, name: 'Sara Kim', emoji: '🦋', grad: 'grad-4', mutual: 6, status: 'Fashion & Design' },
  { id: 5, name: 'Leo Fernandez', emoji: '🔥', grad: 'grad-5', mutual: 17, status: 'Fitness & Food' },
  { id: 6, name: 'Zoe Parker', emoji: '⭐', grad: 'grad-1', mutual: 3, status: 'Music & Dance' },
];

const suggestionsData = [
  { id: 7, name: 'Ryan Walsh', emoji: '🌊', grad: 'grad-2', mutual: 5, status: 'Surfing & Sports' },
  { id: 8, name: 'Nina Patel', emoji: '🌿', grad: 'grad-3', mutual: 8, status: 'Yoga & Wellness' },
  { id: 9, name: 'Chris Weber', emoji: '🎨', grad: 'grad-4', mutual: 2, status: 'Art & Comics' },
];

const Friends = () => {
  const [friends, setFriends] = useState(friendsData);
  const [suggestions, setSuggestions] = useState(suggestionsData);

  const removeFriend = (id) => setFriends((prev) => prev.filter((f) => f.id !== id));
  const addFriend = (person) => {
    setFriends((prev) => [...prev, person]);
    setSuggestions((prev) => prev.filter((s) => s.id !== person.id));
  };

  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">👥 Network</div>
        <h1 className="page-title">Your <span className="gradient-text">Friends</span></h1>
        <p className="page-subtitle">Stay connected with {friends.length} amazing people.</p>
      </div>

      <div className="section-title">Friends ({friends.length})</div>
      <div className="cards-grid">
        {friends.map((f) => (
          <div key={f.id} className="card">
            <div className={`card-avatar ${f.grad}`}>{f.emoji}</div>
            <div className="card-name">{f.name}</div>
            <div className="card-meta">{f.status} · {f.mutual} mutual friends</div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="card-btn btn-primary">💬 Message</button>
              <button className="card-btn btn-outline" onClick={() => removeFriend(f.id)}>Unfriend</button>
            </div>
          </div>
        ))}
      </div>

      {suggestions.length > 0 && (
        <>
          <div className="section-title" style={{ marginTop: '2.5rem' }}>People You May Know</div>
          <div className="cards-grid">
            {suggestions.map((s) => (
              <div key={s.id} className="card">
                <div className={`card-avatar ${s.grad}`}>{s.emoji}</div>
                <div className="card-name">{s.name}</div>
                <div className="card-meta">{s.status} · {s.mutual} mutual friends</div>
                <button className="card-btn btn-primary" onClick={() => addFriend(s)}>➕ Add Friend</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Friends;
