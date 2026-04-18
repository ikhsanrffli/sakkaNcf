import { useState, useRef } from 'react';
import { PageHeader, Tag, Btn, SearchInput } from '../components/UI';
import { interaksiData } from '../data/mockData';
import { useToast } from '../components/ToastProvider';

export default function InteraksiPage() {
  const [search,      setSearch]      = useState('');
  const [negDone,     setNegDone]     = useState(false);
  const [negLoading,  setNegLoading]  = useState(false);
  const [training,    setTraining]    = useState(false);
  const [trainDone,   setTrainDone]   = useState(false);
  const [epoch,       setEpoch]       = useState(0);
  const [loss,        setLoss]        = useState(1.24);
  const [hr,          setHr]          = useState(0.40);
  const toast = useToast();
  const intervalRef = useRef(null);

  const filtered = interaksiData.filter(r =>
    String(r.userId).includes(search) ||
    String(r.itemId).includes(search) ||
    r.namaMenu.toLowerCase().includes(search.toLowerCase())
  );

  const handleGenerateNeg = () => {
    setNegLoading(true);
    setTimeout(() => {
      setNegLoading(false);
      setNegDone(true);
      toast('Negative sampling selesai — 19.636 baris ditambahkan');
    }, 1400);
  };

  const handleTrain = () => {
    if (training) return;
    setTraining(true);
    setTrainDone(false);
    setEpoch(0);
    let ep = 0;
    intervalRef.current = setInterval(() => {
      ep++;
      setEpoch(ep);
      setLoss(parseFloat((1.24 - ep * 0.041).toFixed(3)));
      setHr(parseFloat((0.40 + ep * 0.0162).toFixed(4)));
      if (ep >= 20) {
        clearInterval(intervalRef.current);
        setTraining(false);
        setTrainDone(true);
        toast('Model NCF berhasil dilatih! HR@10 = 0.7243');
      }
    }, 200);
  };

  const pct = Math.round((epoch / 20) * 100);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Data Pemesanan" sub="Implicit feedback biner — input data latih model NCF" badge badgeText="4.909 interaksi positif" />
      <div style={{ padding: '24px 28px' }}>

        {/* Model Status Bar */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap',
          background: 'var(--green-900)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 18px',
          marginBottom: '16px',
          border: '1px solid var(--border-gold)',
          fontSize: '12.5px',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27AE60', boxShadow: '0 0 6px rgba(39,174,96,0.5)' }} />
          <span style={{ fontWeight: 500, color: 'var(--white)' }}>Positive Samples:</span>
          <span style={{ color: 'var(--green-300)' }}>4.909 baris &nbsp;·&nbsp; label = 1</span>

          <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.15)', margin: '0 4px' }} />

          {negDone ? (
            <>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27AE60', boxShadow: '0 0 6px rgba(39,174,96,0.5)' }} />
              <span style={{ color: 'var(--green-300)' }}>Negative: 19.636 (label=0) &nbsp;·&nbsp; Rasio 4:1 ✓</span>
              <Tag variant="green" style={{ marginLeft: 'auto' }}>Siap Dilatih</Tag>
            </>
          ) : (
            <>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--gold-400)', boxShadow: '0 0 6px rgba(232,176,48,0.4)' }} />
              <span style={{ color: 'var(--text-on-green)', opacity: 0.7 }}>Negative samples: belum di-generate</span>
            </>
          )}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Btn
            variant="danger"
            onClick={handleGenerateNeg}
            disabled={negDone || negLoading}
          >
            {negLoading ? 'Generating...' : negDone ? '✓ 19.636 Negative Rows Generated' : '⚡ Generate Negative Samples (4:1)'}
          </Btn>
          <Btn
            variant="success"
            onClick={handleTrain}
            disabled={training}
            style={{ background: trainDone ? 'var(--green-600)' : 'var(--green-700)' }}
          >
            {training ? `⏳ Melatih... Epoch ${epoch}/20` : trainDone ? '↺ Re-Train Model' : '▶ Train Model NCF'}
          </Btn>
          <SearchInput placeholder="Cari encoded user ID..." value={search} onChange={setSearch} />
        </div>

        {/* Progress Bar */}
        {(training || trainDone) && (
          <div style={{
            background: 'var(--white)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            padding: '16px 20px',
            marginBottom: '16px',
          }}>
            <div style={{ fontSize: '13px', fontWeight: 500, color: trainDone ? 'var(--green-700)' : 'var(--green-800)', marginBottom: '10px' }}>
              {trainDone ? '✓ Pelatihan selesai — Model NCF berhasil dilatih!' : `Melatih model NCF... Epoch ${epoch} / 20`}
            </div>
            <div style={{ background: 'var(--gray-100)', borderRadius: '999px', height: '7px', marginBottom: '7px' }}>
              <div style={{
                height: '7px', borderRadius: '999px',
                background: 'linear-gradient(90deg, var(--green-600), var(--gold-400))',
                width: `${pct}%`,
                transition: 'width 0.3s ease',
              }} />
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {trainDone
                ? 'Final → HR@10: 0.7243 · NDCG@10: 0.5811 · Loss: 0.418'
                : `Loss: ${loss.toFixed(3)} · HR@10: ${hr.toFixed(4)} · NDCG@10: ${(hr * 0.80).toFixed(4)}`}
            </div>
          </div>
        )}

        {/* Table */}
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'var(--green-900)' }}>
                {['Encoded User ID', 'Encoded Item ID', 'Nama Menu', 'Nilai Biner', 'Tipe Sampel'].map(h => (
                  <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gold-200)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={i} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                  <td style={{ padding: '11px 14px' }}><Tag variant="green">{r.userId}</Tag></td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="gold">{r.itemId}</Tag></td>
                  <td style={{ padding: '11px 14px', fontWeight: 500 }}>{r.namaMenu}</td>
                  <td style={{ padding: '11px 14px', fontWeight: 600, color: 'var(--green-600)' }}>{r.biner}</td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="green">{r.tipe}</Tag></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ padding: '10px 16px', fontSize: '11.5px', color: 'var(--text-muted)', borderTop: '1px solid var(--gray-100)' }}>
            Menampilkan {filtered.length} dari 4.909 interaksi positif (label = 1)
          </div>
        </div>
      </div>
    </div>
  );
}
