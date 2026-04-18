import { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState(false);

  const handleLogin = () => {
    if (username === 'sanz' && password === '1234') {
      setError(false);
      onLogin();
    } else {
      setError(true);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleLogin(); };

  const s = styles;
  return (
    <div style={s.page}>
      <div style={s.bgGlow1} />
      <div style={s.bgGlow2} />
      <div style={s.grid} />

      <div style={s.card} className="animate-slide-up">
        <div style={s.goldBar} />

        {/* Logo */}
        <div style={s.logoWrap}>
          <div style={s.logoCircle}>
            <span style={s.logoLetter}>S</span>
          </div>
          <div style={s.title}>Sakka Base</div>
          <div style={s.subtitle}>Sistem Rekomendasi Menu — NCF Admin Panel</div>
        </div>

        {/* Form */}
        <div style={s.formGroup}>
          <label style={s.label}>Username</label>
          <input
            style={s.input}
            type="text"
            placeholder="Masukkan username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>
        <div style={s.formGroup}>
          <label style={s.label}>Password</label>
          <input
            style={s.input}
            type="password"
            placeholder="Masukkan password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>

        <button style={s.btnLogin} onClick={handleLogin}>
          Masuk ke Sistem
          <div style={s.btnGoldLine} />
        </button>

        {error && (
          <div style={s.errorBox}>
            ⚠ Kredensial tidak valid. Username atau password salah.
          </div>
        )}

        <div style={s.hint}>
          Demo: <code style={s.code}>sanz</code> / <code style={s.code}>1234</code>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--green-900)',
    position: 'relative',
    overflow: 'hidden',
  },
  bgGlow1: {
    position: 'absolute',
    width: '600px', height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(ellipse, rgba(38,112,68,0.25) 0%, transparent 70%)',
    bottom: '-100px', left: '-100px',
    pointerEvents: 'none',
  },
  bgGlow2: {
    position: 'absolute',
    width: '500px', height: '400px',
    borderRadius: '50%',
    background: 'radial-gradient(ellipse, rgba(232,176,48,0.06) 0%, transparent 70%)',
    top: '-80px', right: '-80px',
    pointerEvents: 'none',
  },
  grid: {
    position: 'absolute', inset: 0, pointerEvents: 'none',
    backgroundImage: `
      repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.015) 39px, rgba(255,255,255,0.015) 40px),
      repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.015) 39px, rgba(255,255,255,0.015) 40px)
    `,
  },
  card: {
    background: 'var(--white)',
    borderRadius: 'var(--radius-xl)',
    padding: '44px 48px',
    width: '420px',
    boxShadow: 'var(--shadow-lg), 0 0 0 1px rgba(232,176,48,0.2)',
    position: 'relative',
  },
  goldBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, var(--gold-500), var(--gold-300), var(--gold-500))',
    borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
  },
  logoWrap: { textAlign: 'center', marginBottom: '32px' },
  logoCircle: {
    width: '64px', height: '64px',
    background: 'var(--green-700)',
    borderRadius: 'var(--radius-lg)',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: '12px',
    boxShadow: '0 4px 16px rgba(13,40,24,0.25), 0 0 0 3px rgba(232,176,48,0.3)',
  },
  logoLetter: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '26px',
    color: 'var(--gold-300)',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '22px',
    color: 'var(--green-800)',
    marginBottom: '4px',
  },
  subtitle: { fontSize: '13px', color: 'var(--text-muted)' },
  formGroup: { marginBottom: '18px' },
  label: {
    display: 'block',
    fontSize: '12px', fontWeight: 500,
    color: 'var(--text-secondary)',
    marginBottom: '7px',
    letterSpacing: '0.03em',
  },
  input: {
    width: '100%',
    padding: '11px 14px',
    border: '1.5px solid var(--gray-200)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--off-white)',
    color: 'var(--text-primary)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '14px',
    outline: 'none',
  },
  btnLogin: {
    width: '100%',
    padding: '13px',
    background: 'var(--green-700)',
    color: 'var(--white)',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '15px', fontWeight: 500,
    cursor: 'pointer',
    marginTop: '8px',
    position: 'relative',
    overflow: 'hidden',
  },
  btnGoldLine: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: '2px',
    background: 'linear-gradient(90deg, var(--gold-400), var(--gold-300))',
  },
  errorBox: {
    fontSize: '12.5px',
    color: '#C0392B',
    textAlign: 'center',
    marginTop: '12px',
    padding: '8px 12px',
    background: '#FDEAEA',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid rgba(192,57,43,0.2)',
  },
  hint: { fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '16px' },
  code: { background: 'var(--gray-100)', padding: '2px 6px', borderRadius: '4px', fontSize: '11px' },
};
