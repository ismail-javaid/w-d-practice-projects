
import { useState } from 'react';
import { supabase } from '../lib/supabase';

function AdminLogin({ onLoginSuccess, onBackToStore }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      // Admin role backend se verify hoga.
      const response = await fetch('http://localhost:3000/admin/me', {
        headers: {
          Authorization: `Bearer ${data.session.access_token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || result.role !== 'admin') {
        await supabase.auth.signOut();
        throw new Error('You are not authorized as an admin.');
      }
      

      onLoginSuccess();
    } catch (error) {
      setErrorMessage(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container login-page">
      <section className="card login-card" aria-labelledby="admin-login-heading">
        <div className="login-header">
          <span className="demo-badge">Secure Admin Login</span>
          <h1 id="admin-login-heading" className="login-title">
            Admin Sign In
          </h1>
          <p className="login-subtitle">
            Sign in to manage store products in the Admin Dashboard.
          </p>
        </div>

        <form className="product-form" onSubmit={handleSubmit} noValidate>
          {errorMessage && (
            <div className="form-validation-error" role="alert">
              {errorMessage}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="admin-email" className="form-label">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              className="form-input"
              placeholder="Enter admin email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="admin-password" className="form-label">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <div className="login-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In to Admin'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={onBackToStore}
            >
              Back to Store
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AdminLogin;
