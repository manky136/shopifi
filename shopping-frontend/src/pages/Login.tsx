import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import '../styles/auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const { login, register, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (showRegister) {
        await register(email, password);
        setShowRegister(false);
        setEmail('');
        setPassword('');
      } else {
        await login(email, password);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{showRegister ? '✨ Create Account' : '🛍️ Welcome'}</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Loading...' : showRegister ? 'Create Account' : 'Login'}
          </button>
        </form>
        <p>
          {showRegister ? 'Already have an account?' : "Don't have an account?"}
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              setShowRegister(!showRegister);
              setError('');
            }}
          >
            {showRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
}