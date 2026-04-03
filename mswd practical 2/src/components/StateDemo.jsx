import { useState } from "react";

// Exercise 2 (Sheet 2): State management with useState hook
// Demonstrates defining & updating state, user interaction via button clicks,
// and reflecting updated state in the UI.

function StateDemo() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([]);
  const [bgColor, setBgColor] = useState("#1e1b4b");

  const colors = ["#1e1b4b", "#14532d", "#7f1d1d", "#1e3a5f", "#3b1f6b"];

  const updateCount = (delta) => {
    const newCount = count + delta;
    setCount(newCount);
    setHistory((prev) => [
      { action: delta > 0 ? `+${delta}` : `${delta}`, result: newCount, time: new Date().toLocaleTimeString() },
      ...prev.slice(0, 9),
    ]);
  };

  const addMessage = () => {
    if (!inputText.trim()) return;
    setMessages([{ id: Date.now(), text: inputText }, ...messages]);
    setInputText("");
  };

  const removeMessage = (id) => {
    setMessages(messages.filter((m) => m.id !== id));
  };

  const pickColor = () => {
    const next = colors[(colors.indexOf(bgColor) + 1) % colors.length];
    setBgColor(next);
  };

  return (
    <div className="card">
      <h2 className="card-title">⚡ useState Demos</h2>
      <p className="card-subtitle">
        Exercise 2 (Sheet 2) — State management, button interactions &amp; UI reflection
      </p>

      {/* Demo 1: Counter */}
      <div className="demo-section">
        <h3 className="demo-title">Demo 1: Counter</h3>
        <p className="demo-desc">Uses <code>useState</code> to track a numeric value with increment / decrement / reset.</p>
        <div className="counter-display">{count}</div>
        <div className="counter-btns">
          <button id="dec-btn" className="btn-danger" onClick={() => updateCount(-1)}>− Decrement</button>
          <button id="reset-btn" className="btn-secondary" onClick={() => { setCount(0); setHistory([]); }}>⟳ Reset</button>
          <button id="inc-btn" className="btn-success" onClick={() => updateCount(1)}>+ Increment</button>
        </div>
        {history.length > 0 && (
          <div className="history-log">
            <p className="history-label">Action History:</p>
            {history.map((h, i) => (
              <span key={i} className="history-chip">
                {h.action} → {h.result} <em>({h.time})</em>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Demo 2: Dynamic message list */}
      <div className="demo-section">
        <h3 className="demo-title">Demo 2: Dynamic Message List</h3>
        <p className="demo-desc">Add &amp; remove messages dynamically — state drives the list rendering.</p>
        <div className="msg-input-row">
          <input
            id="msg-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addMessage()}
            placeholder="Type a message and press Enter or Add…"
          />
          <button id="add-msg-btn" className="btn-primary" onClick={addMessage}>Add</button>
        </div>
        {messages.length === 0 ? (
          <div className="empty-state">No messages yet.</div>
        ) : (
          <ul className="msg-list">
            {messages.map((m) => (
              <li key={m.id} className="msg-item">
                <span>{m.text}</span>
                <button className="btn-remove" onClick={() => removeMessage(m.id)} title="Remove">✕</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Demo 3: Background color toggler */}
      <div className="demo-section color-demo" style={{ background: bgColor }}>
        <h3 className="demo-title" style={{ color: "#fff" }}>Demo 3: Background Color Toggle</h3>
        <p className="demo-desc" style={{ color: "#cbd5e1" }}>
          Each button click cycles through preset colors — demonstrating immediate UI reflection.
        </p>
        <button id="change-color-btn" className="btn-primary" onClick={pickColor}>
          🎨 Change Background Color
        </button>
        <p style={{ color: "#94a3b8", marginTop: "0.5rem", fontSize: "0.8rem" }}>
          Current: <code style={{ color: "#e2e8f0" }}>{bgColor}</code>
        </p>
      </div>
    </div>
  );
}

export default StateDemo;
