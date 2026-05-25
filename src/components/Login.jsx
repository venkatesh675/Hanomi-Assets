import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ setAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Hardcoded auth as per user instructions
    if (
      (email === 'venkatesh@hanomi.ai' && password === 'Qtr@2510') ||
      (email === 'HanomiAssets' && password === 'Admin')
    ) {
      setAuth(true);
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Only authorized admins may access this system.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '2rem' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <img src="/logo.png" alt="Hanomi Logo" style={{ height: '48px', marginBottom: '1rem' }} />
          <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-secondary)' }}>Sign in to Hanomi Assets</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {error && (
            <div style={{ 
              color: 'var(--danger-color)', 
              backgroundColor: 'rgba(239,68,68,0.1)', 
              padding: '0.75rem', 
              borderRadius: '8px', 
              fontSize: '0.875rem',
              border: '1px solid rgba(239,68,68,0.2)'
            }}>
              {error}
            </div>
          )}
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>Username / Email</label>
            <input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@hanomi.ai"
              style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--surface-border)', outline: 'none', fontFamily: 'inherit' }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', boxSizing: 'border-box', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--surface-border)', outline: 'none', fontFamily: 'inherit' }}
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem', padding: '0.75rem' }}>
            Secure Login
          </button>
        </form>
      </div>
    </div>
  );
}
