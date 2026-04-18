import { PageHeader, Tag, InfoCard } from '../components/UI';
import { barChartData } from '../data/mockData';

function StatCard({ label, value, note, accentColor, icon }) {
  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: accentColor }} />
      <div style={{
        width: '36px', height: '36px',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--green-50)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '12px', fontSize: '18px',
      }}>
        {icon}
      </div>
      <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
        {label}
      </div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '26px', fontWeight: 300, color: 'var(--green-800)', letterSpacing: '-0.5px' }}>
        {value}
      </div>
      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>{note}</div>
    </div>
  );
}

function BarChart() {
  const max = Math.max(...barChartData.map(d => d.nilai));
  return (
    <div style={{
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      padding: '22px',
      marginBottom: '20px',
    }}>
      <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--green-800)', marginBottom: '4px' }}>
        Interaksi Pengguna per Bulan
      </div>
      <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '20px' }}>
        Distribusi transaksi — 2024
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '110px' }}>
        {barChartData.map(({ bulan, nilai }) => (
          <div key={bulan} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
            <div
              title={`${nilai} interaksi`}
              style={{
                width: '100%',
                height: `${Math.round((nilai / max) * 90) + 6}px`,
                borderRadius: '4px 4px 0 0',
                background: 'var(--green-200)',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--gold-400)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--green-200)'}
            />
            <span style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>{bulan}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Beranda"
        sub="Ringkasan data eksperimen Neural Collaborative Filtering"
        badge
        badgeText="Model Aktif"
      />
      <div style={{ padding: '24px 28px' }}>
        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '24px' }}>
          <StatCard
            label="Total Pengguna" value="1.211" note="Unique customers terdaftar"
            icon="👤" accentColor="linear-gradient(90deg, var(--green-500), var(--green-300))"
          />
          <StatCard
            label="Total Menu" value="207" note="Item dikatalogkan"
            icon="📋" accentColor="linear-gradient(90deg, var(--gold-500), var(--gold-300))"
          />
          <StatCard
            label="Total Interaksi" value="4.909" note="Implicit feedback positif"
            icon="🔗" accentColor="linear-gradient(90deg, var(--green-400), var(--gold-400))"
          />
        </div>

        {/* Bar Chart */}
        <BarChart />

        {/* Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <InfoCard
            title="Status Model NCF"
            rows={[
              { label: 'Epoch terakhir',     value: '20 / 20' },
              { label: 'Hit Ratio (HR@10)',  value: '0.7243' },
              { label: 'NDCG@10',            value: '0.5811' },
              { label: 'Loss akhir',         value: '0.418' },
              { label: 'Status',             value: <Tag variant="green">Terlatih ✓</Tag> },
            ]}
          />
          <InfoCard
            title="Konfigurasi Preprocessing"
            rows={[
              { label: 'Rasio train / test',  value: '80% / 20%' },
              { label: 'Negative sampling',   value: '4 : 1' },
              { label: 'Embedding size',      value: '64' },
              { label: 'Hidden layers',       value: '[128, 64, 32]' },
              { label: 'Arsitektur',          value: <Tag variant="gold">NeuMF</Tag> },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
