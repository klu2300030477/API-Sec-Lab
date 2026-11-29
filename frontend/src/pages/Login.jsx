
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiShield } from 'react-icons/fi';

export default function Login() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      await login(form.username, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Invalid username or password. Please sign up if you do not have an account.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="grid-bg"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="auth-container">
        <div className="auth-left">
          <div className="brand">
            <div className="brand-icon">
              <FiShield />
            </div>
            <h1>API-SecLab</h1>
            <p className="tagline">
              Learn API Security Through Deliberately Vulnerable Services
            </p>
          </div>

          <div className="features">
            <div className="feature">
              <span className="feature-num">01</span>
              <div>
                <h4>Isolated Sandbox</h4>
                <p>Safe, reproducible lab environment</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-num">02</span>
              <div>
                <h4>OWASP Top 10</h4>
                <p>10 API vulnerability categories</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-num">03</span>
              <div>
                <h4>Hardened Twins</h4>
                <p>Compare vulnerable vs secure code</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <form className="auth-form glass" onSubmit={handleSubmit}>
            <div className="form-header">
              <h2>Welcome back 👋</h2>
              <p>Sign in to continue your security journey</p>
            </div>

            {error && (
              <div className="alert error">
                {error}
              </div>
            )}

            <div className="input-group">
              <label>Username</label>
              <div className="input-wrapper">
                <FiMail className="input-icon" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="input-wrapper">
                <FiLock className="input-icon" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? (
                <span className="btn-spinner"></span>
              ) : (
                'Sign In'
              )}
            </button>

            <p className="auth-footer">
              Don't have an account?{' '}
              <Link to="/signup">Create one</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
