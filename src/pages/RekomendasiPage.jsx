import { useState } from 'react';
import { PageHeader, Btn } from '../components/UI';
import { rekomData } from '../data/mockData';

const USER_OPTIONS = [
  { value: '',  label: '— Pilih pengguna terlebih dahulu —' },
  { value: '0', label: 'User 0  ·  TRX-2024-001234' },
  { value: '1', label: 'User 1  ·  TRX-2024-005892' },
  { value: '2', label: 'User 2  ·  TRX-2024-010045' },
  { value: '3', label: 'User 3  ·  TRX-2024-018823' },
  { value: '4', label: 'User 4  ·  TRX-2024-022401' },
  { value: '5', label: 'User 5  ·  TRX-2024-030017' },
];

function RekomCard({ item, rank }) {
  const isFirst = rank === 1;
  return (
    <div style={{
      background: isFirst ? 'var(--gold-50)' : 'var(--white)',
      border: `1px solid ${isFirst ? 'var(--gold-400)' : 'var(--border)'}`,
      borderRadius: 'var(--radius-lg)',
      padding: '16px 12px',
      textAlign: 'center',
      transition: 'all 0.2s',
      cursor: 'default',
      position: 'relative',
      animation: 'fadeIn 0.3s ease both',
    }}>
      {/* Rank Badge */}
      <div style={{ position: 'absolute', top: '8px', left: '8px', fontSize: '10px', fontWeight: 500, color: isFirst ? 'var(--gold-600)' : 'var(--text-muted)' }}>
        {isFirst ? '🥇' : `#${rank}`}
      </div>

      {/* Thumb */}
      <div style={{
        width: '60px', height: '60px',
        borderRadius: 'var(--radius-md)',
        margin: '0 auto 10px',
        background: isFirst ? 'var(--gold-100)' : 'var(--green-50)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '28px',
        border: `1px solid ${isFirst ? 'var(--border-gold)' : 'var(--border)'}`,
      }}>
        {item.emoji}
      </div>

      {/* Name */}
      <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.35 }}>
        {item.nama}
      </div>

      {/* Score Bar */}
      <div style={{ background: 'var(--gray-100)', borderRadius: '999px', height: '4px', marginBottom: '5px' }}>
        <div style={{
          height: '4px', borderRadius: '999px',
          background: 'linear-gradient(90deg, var(--green-500), var(--gold-400))',
          width: `${item.skor * 100}%`,
        }} />
      </div>

      {/* Score */}
      <div style={{ fontSize: '12.5px', fontWeight: 500, color: isFirst ? 'var(--gold-700)' : 'var(--green-700)' }}>
        ŷui = {item.skor.toFixed(2)}
      </div>
    </div>
  );
}

export default function RekomendasiPage() {
  const [selectedUser, setSelectedUser] = useState('');
  const [topK,         setTopK]         = useState('5');
  const [results,      setResults]      = useState(null);

  const handleGetRekom = () => {
    if (!selectedUser) {
      setResults('empty');
      return;
    }
    const data = (rekomData[parseInt(selectedUser)] || []).slice(0, parseInt(topK));
    setResults(data);
  };

  const selectStyle = {
    padding: '9px 14px',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--off-white)',
    color: 'var(--text-primary)',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '13px',
    outline: 'none',
    minWidth: '220px',
  };

  return (
    <div className="animate-fade-in">
      <PageHeader title="Hasil Rekomendasi Menu" sub="Output layer NCF — skor prediksi ŷui per item menu" badge badgeText="Model Siap" />
      <div style={{ padding: '24px 28px' }}>

        {/* Control Panel */}
        <div style={{
          background: 'var(--white)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
          padding: '22px',
          marginBottom: '20px',
        }}>
          {/* Panel Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', fontWeight: 500, color: 'var(--green-800)', marginBottom: '18px', paddingBottom: '12px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: '3px', height: '18px', background: 'var(--gold-400)', borderRadius: '2px' }} />
            Panel Kontrol Simulasi Rekomendasi NCF
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>Pilih Pengguna / Nomor Transaksi</label>
              <select style={selectStyle} value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
                {USER_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-secondary)' }}>Jumlah Rekomendasi (Top-K)</label>
              <select style={{ ...selectStyle, minWidth: '180px' }} value={topK} onChange={e => setTopK(e.target.value)}>
                <option value="5">Tampilkan Top-5</option>
                <option value="10">Tampilkan Top-10</option>
              </select>
            </div>
            <Btn variant="gold" onClick={handleGetRekom} style={{ alignSelf: 'flex-end' }}>
              Dapatkan Rekomendasi ↗
            </Btn>
          </div>
        </div>

        {/* Results */}
        {!results && (
          <div style={{ textAlign: 'center', padding: '56px 20px', color: 'var(--text-muted)', fontSize: '13.5px' }}>
            <div style={{ fontSize: '36px', marginBottom: '10px', opacity: 0.4 }}>⭐</div>
            Pilih pengguna dan klik "Dapatkan Rekomendasi" untuk melihat hasil prediksi NCF
          </div>
        )}

        {results === 'empty' && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontSize: '13px' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>⚠</div>
            Pilih pengguna terlebih dahulu.
          </div>
        )}

        {Array.isArray(results) && (
          <>
            <div style={{
              fontSize: '13px', color: 'var(--text-secondary)',
              marginBottom: '14px', padding: '10px 16px',
              background: 'var(--green-50)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(38,112,68,0.15)',
            }}>
              Menampilkan <strong>Top-{topK}</strong> rekomendasi untuk{' '}
              <strong>User {selectedUser}</strong> — Probabilitas prediksi ŷui dari output layer NCF
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: '14px' }}>
              {results.map((item, i) => (
                <RekomCard key={i} item={item} rank={i + 1} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
