import { useState } from 'react';

const chatUsers = [
  { id: 1, name: 'Alex Rivera', emoji: '😎', grad: 'grad-1', lastMsg: 'Hey! How are you?', online: true },
  { id: 2, name: 'Mia Chen', emoji: '🌸', grad: 'grad-2', lastMsg: 'Did you see that sunset?', online: true },
  { id: 3, name: 'Jake Morrison', emoji: '🎮', grad: 'grad-3', lastMsg: 'Game night tomorrow?', online: false },
  { id: 4, name: 'Sara Kim', emoji: '🦋', grad: 'grad-4', lastMsg: 'Love your new post!', online: true },
];

const initialMessages = {
  1: [
    { id: 1, text: 'Hey! How are you doing?', me: false },
    { id: 2, text: 'I\'m great! Just got back from the photoshoot 📸', me: true },
    { id: 3, text: 'That sounds amazing! Can\'t wait to see the pics', me: false },
  ],
  2: [
    { id: 1, text: 'Did you see that sunset yesterday?', me: false },
    { id: 2, text: 'Yes! It was absolutely breathtaking 🌅', me: true },
  ],
  3: [
    { id: 1, text: 'Game night tomorrow?', me: false },
    { id: 2, text: 'I\'m in! What are we playing?', me: true },
    { id: 3, text: 'New fantasy RPG I just got!', me: false },
  ],
  4: [
    { id: 1, text: 'Love your new post! The aesthetic is 🔥', me: false },
    { id: 2, text: 'Thank you so much! You\'re so sweet 💜', me: true },
  ],
};

const Chat = () => {
  const [activeUser, setActiveUser] = useState(chatUsers[0]);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => ({
      ...prev,
      [activeUser.id]: [
        ...(prev[activeUser.id] || []),
        { id: Date.now(), text: input, me: true },
      ],
    }));
    setInput('');
  };

  return (
    <div>
      <div style={{ padding: '1.5rem 0 1rem' }}>
        <h1 className="page-title" style={{ fontSize: '1.8rem' }}>
          💬 <span className="gradient-text">Messages</span>
        </h1>
      </div>
      <div className="chat-container">
        {/* Sidebar */}
        <div className="chat-sidebar">
          <div className="chat-sidebar-header">Conversations</div>
          {chatUsers.map((u) => (
            <div
              key={u.id}
              className={`chat-user ${activeUser.id === u.id ? 'active' : ''}`}
              onClick={() => setActiveUser(u)}
            >
              <div className={`chat-user-avatar ${u.grad}`}>
                {u.emoji}
                {u.online && <span className="online-dot" />}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div className="chat-user-name">{u.name}</div>
                <div className="chat-user-msg">{u.lastMsg}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Main */}
        <div className="chat-main">
          <div className="chat-header">
            <div className={`chat-user-avatar ${activeUser.grad}`}>
              {activeUser.emoji}
              {activeUser.online && <span className="online-dot" />}
            </div>
            <div>
              <div style={{ fontWeight: 700 }}>{activeUser.name}</div>
              <div style={{ fontSize: '0.8rem', color: activeUser.online ? '#10b981' : 'var(--text-muted)' }}>
                {activeUser.online ? '● Online' : '○ Offline'}
              </div>
            </div>
          </div>

          <div className="chat-messages">
            {(messages[activeUser.id] || []).map((msg) => (
              <div key={msg.id} className={`message ${msg.me ? 'me' : ''}`}>
                {!msg.me && (
                  <div className={`msg-avatar ${activeUser.grad}`}>{activeUser.emoji}</div>
                )}
                <div className="msg-bubble">{msg.text}</div>
                {msg.me && (
                  <div className="msg-avatar grad-5">🧑</div>
                )}
              </div>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              className="chat-input"
              placeholder={`Message ${activeUser.name}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button className="send-btn" onClick={sendMessage}>➤</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
