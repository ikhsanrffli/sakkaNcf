/* ===== PAGE HEADER ===== */
export function PageHeader({ title, sub, badge, badgeText }) {
  return (
    <div style={{
      background: 'var(--white)',
      padding: '20px 28px',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 50,
      boxShadow: 'var(--shadow-sm)',
    }}>
      <div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px', color: 'var(--green-800)' }}>
          {title}
        </div>
        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>
      </div>
      {badge && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '6px 14px',
          background: 'var(--green-50)',
          border: '1px solid rgba(38,112,68,0.2)',
          borderRadius: '999px',
          fontSize: '12px', color: 'var(--green-700)', fontWeight: 500,
        }}>
          <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#27AE60' }} />
          {badgeText}
        </div>
      )}
    </div>
  );
}

/* ===== CARD ===== */
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ===== TAG / BADGE ===== */
export function Tag({ children, variant = 'green' }) {
  const variants = {
    green: { background: 'var(--green-50)',  color: 'var(--green-700)', border: '1px solid rgba(38,112,68,0.2)' },
    gold:  { background: 'var(--gold-50)',   color: 'var(--gold-700)',  border: '1px solid rgba(232,176,48,0.25)' },
    gray:  { background: 'var(--gray-100)',  color: 'var(--gray-600)',  border: '1px solid var(--gray-200)' },
    red:   { background: '#FEF2F2',          color: '#C0392B',         border: '1px solid rgba(192,57,43,0.15)' },
  };
  return (
    <span style={{
      display: 'inline-block',
      padding: '2.5px 9px',
      borderRadius: '999px',
      fontSize: '11px', fontWeight: 500,
      ...variants[variant],
    }}>
      {children}
    </span>
  );
}

/* ===== BUTTON ===== */
export function Btn({ children, variant = 'outline', onClick, disabled = false, style = {} }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '6px',
    padding: '8px 16px',
    borderRadius: 'var(--radius-md)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '13px', fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.18s',
    border: 'none',
    opacity: disabled ? 0.6 : 1,
  };
  const variants = {
    primary: { background: 'var(--green-700)', color: 'var(--white)' },
    outline: { background: 'var(--white)',     color: 'var(--text-secondary)', border: '1px solid var(--border)' },
    gold:    { background: 'var(--gold-400)',  color: 'var(--gold-900)' },
    danger:  { background: '#FEF2F2',          color: '#C0392B', border: '1px solid rgba(192,57,43,0.2)' },
    success: { background: 'var(--green-700)', color: 'var(--white)' },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...style }} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/* ===== SEARCH INPUT ===== */
export function SearchInput({ placeholder, value, onChange }) {
  return (
    <input
      style={{
        marginLeft: 'auto',
        padding: '8px 14px',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '13px',
        color: 'var(--text-primary)',
        background: 'var(--white)',
        width: '210px',
        outline: 'none',
      }}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

/* ===== DATA TABLE ===== */
export function DataTable({ columns, rows }) {
  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
        <thead>
          <tr style={{ background: 'var(--green-900)' }}>
            {columns.map((col) => (
              <th key={col} style={{
                padding: '11px 14px',
                textAlign: 'left',
                fontSize: '11px', fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: 'var(--gold-200)',
                whiteSpace: 'nowrap',
              }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: i < rows.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding: '11px 14px', color: 'var(--text-primary)' }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{
        padding: '10px 16px',
        fontSize: '11.5px', color: 'var(--text-muted)',
        borderTop: '1px solid var(--gray-100)',
      }}>
        Menampilkan {rows.length} data
      </div>
    </div>
  );
}

/* ===== INFO CARD ===== */
export function InfoCard({ title, rows }) {
  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      padding: '18px 20px',
    }}>
      <div style={{
        fontSize: '13px', fontWeight: 500, color: 'var(--green-800)',
        marginBottom: '12px', paddingBottom: '10px',
        borderBottom: '1px solid var(--border)',
      }}>
        {title}
      </div>
      {rows.map(({ label, value }) => (
        <div key={label} style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '5px 0', fontSize: '12.5px',
        }}>
          <span style={{ color: 'var(--text-muted)' }}>{label}</span>
          <span style={{ fontWeight: 500 }}>{value}</span>
        </div>
      ))}
    </div>
  );
}
