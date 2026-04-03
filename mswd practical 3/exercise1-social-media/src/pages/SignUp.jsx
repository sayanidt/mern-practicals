import { useState } from 'react';

const SignUp = () => {
  const [mode, setMode] = useState('signup'); // 'signup' or 'login'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(mode === 'signup' ? `Welcome to SocialSphere, ${form.name || form.email}! 🎉` : `Welcome back, ${form.email}! 👋`);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: 56, height: 56, background: 'var(--gradient-primary)',
            borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem', margin: '0 auto 1rem',
          }}>✨</div>
          <h2 className="auth-title">
            {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="auth-subtitle">
            {mode === 'signup'
              ? 'Join SocialSphere and connect with the world'
              : 'Sign in to your SocialSphere account'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Alex Rivera"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {mode === 'signup' && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                className="form-input"
                type="password"
                name="confirm"
                placeholder="••••••••"
                value={form.confirm}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <button type="submit" className="card-btn btn-primary btn-block">
            {mode === 'signup' ? '🚀 Create Account' : '🔑 Sign In'}
          </button>
        </form>

        <div className="auth-divider">or</div>

        <div className="auth-toggle">
          {mode === 'signup' ? (
            <>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setMode('login'); }}>Sign In</a></>
          ) : (
            <>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setMode('signup'); }}>Sign Up</a></>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignUp;
