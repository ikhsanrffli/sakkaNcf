const NAV_ITEMS = [
  {
    section: 'Utama',
    items: [
      { id: 'dashboard', label: 'Beranda', icon: IconDashboard },
    ],
  },
  {
    section: 'Data Master',
    items: [
      { id: 'pengguna',    label: 'Data Pengguna', icon: IconUser },
      { id: 'menu',        label: 'Data Menu',     icon: IconMenu },
    ],
  },
  {
    section: 'Model NCF',
    items: [
      { id: 'interaksi',    label: 'Data Pemesanan',    icon: IconInteraksi },
      { id: 'rekomendasi',  label: 'Hasil Rekomendasi', icon: IconStar },
    ],
  },
];

function IconDashboard() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".8"/>
      <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".8"/>
      <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".5"/>
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".5"/>
    </svg>
  );
}
function IconUser() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5.5" r="2.8" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M2.5 14c0-3.038 2.462-5.5 5.5-5.5s5.5 2.462 5.5 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function IconMenu() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="2.5" width="14" height="2" rx="1" fill="currentColor" opacity=".8"/>
      <rect x="1" y="7" width="10" height="2" rx="1" fill="currentColor" opacity=".6"/>
      <rect x="1" y="11.5" width="12" height="2" rx="1" fill="currentColor" opacity=".4"/>
    </svg>
  );
}
function IconInteraksi() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="4" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3"/>
      <circle cx="12" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M6.2 8h3.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
function IconStar() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5l1.6 3.2 3.5.5-2.5 2.5.6 3.5L8 9.8l-3.2 1.4.6-3.5L3 5.2l3.5-.5z"
        stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Sidebar({ activePage, setActivePage, onLogout }) {
  const s = styles;
  return (
    <aside style={s.sidebar}>
      {/* Logo */}
      <div style={s.logoWrap}>
        <div style={s.logoBox}><span style={s.logoLetter}>S</span></div>
        <div>
          <div style={s.logoName}>Sakka Base</div>
          <div style={s.logoTag}>NCF Admin Panel</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={s.navWrap}>
        {NAV_ITEMS.map(({ section, items }) => (
          <div key={section}>
            <div style={s.sectionLabel}>{section}</div>
            {items.map(({ id, label, icon: Icon }) => (
              <div
                key={id}
                style={{
                  ...s.navItem,
                  ...(activePage === id ? s.navItemActive : {}),
                }}
                onClick={() => setActivePage(id)}
              >
                {activePage === id && <div style={s.activeBar} />}
                <Icon />
                {label}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={s.sidebarBottom}>
        <div style={s.userPill}>
          <div style={s.avatar}>AD</div>
          <span style={s.userName}>Admin</span>
          <button style={s.btnLogout} onClick={onLogout}>Keluar</button>
        </div>
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 'var(--sidebar-w)',
    background: 'var(--green-800)',
    minHeight: '100vh',
    position: 'fixed',
    top: 0, left: 0,
    display: 'flex',
    flexDirection: 'column',
    borderRight: '1px solid rgba(255,255,255,0.07)',
    zIndex: 100,
  },
  logoWrap: {
    padding: '24px 20px 20px',
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoBox: {
    width: '40px', height: '40px',
    background: 'var(--green-600)',
    borderRadius: 'var(--radius-md)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '1px solid var(--border-gold)',
    flexShrink: 0,
  },
  logoLetter: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '18px',
    color: 'var(--gold-300)',
  },
  logoName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '14px',
    color: 'var(--white)',
    lineHeight: 1.2,
  },
  logoTag: {
    fontSize: '10px',
    color: 'var(--text-on-green)',
    opacity: 0.7,
    marginTop: '1px',
  },
  navWrap: {
    flex: 1,
    padding: '16px 10px 0',
    overflowY: 'auto',
  },
  sectionLabel: {
    fontSize: '9.5px',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: 'var(--green-300)',
    opacity: 0.6,
    padding: '12px 10px 5px',
    fontWeight: 500,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '9px 12px',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    fontSize: '13.5px',
    color: 'var(--text-on-green)',
    marginBottom: '2px',
    position: 'relative',
    transition: 'background 0.18s, color 0.18s',
  },
  navItemActive: {
    background: 'var(--green-600)',
    color: 'var(--white)',
  },
  activeBar: {
    position: 'absolute',
    left: 0, top: '50%',
    transform: 'translateY(-50%)',
    width: '3px', height: '60%',
    background: 'var(--gold-400)',
    borderRadius: '0 3px 3px 0',
  },
  sidebarBottom: {
    padding: '16px 10px',
    borderTop: '1px solid rgba(255,255,255,0.07)',
  },
  userPill: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 12px',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 'var(--radius-md)',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  avatar: {
    width: '28px', height: '28px',
    borderRadius: '50%',
    background: 'var(--green-600)',
    border: '1.5px solid var(--border-gold)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '11px', fontWeight: 500,
    color: 'var(--gold-200)',
    flexShrink: 0,
  },
  userName: { fontSize: '12px', color: 'var(--white)', fontWeight: 500, flex: 1 },
  btnLogout: {
    fontSize: '11px',
    color: 'var(--text-on-green)',
    opacity: 0.65,
    background: 'none', border: 'none', cursor: 'pointer',
    padding: '3px 6px',
    borderRadius: '4px',
    fontFamily: "'DM Sans', sans-serif",
  },
};
