import { useState } from 'react';
import { PageHeader, Tag, Btn, SearchInput } from '../components/UI';
import { userData, menuData } from '../data/mockData';
import { useToast } from '../components/ToastProvider';

function ActionBtns({ onEdit, onDelete }) {
  return (
    <span>
      <button onClick={onEdit} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 500, color: 'var(--green-600)', padding: '4px 8px', borderRadius: '4px', fontFamily: "'DM Sans', sans-serif" }}>
        Edit
      </button>
      <button onClick={onDelete} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 500, color: '#C0392B', padding: '4px 8px', borderRadius: '4px', fontFamily: "'DM Sans', sans-serif" }}>
        Hapus
      </button>
    </span>
  );
}

export function PenggunaPage() {
  const [search, setSearch] = useState('');
  const toast = useToast();

  const filtered = userData.filter(r =>
    r.transaksi.toLowerCase().includes(search.toLowerCase()) ||
    String(r.encodedId).includes(search)
  );

  return (
    <div className="animate-fade-in">
      <PageHeader title="Data Pengguna" sub="Manajemen encoded user ID berdasarkan nomor transaksi" badge badgeText="1.211 pengguna" />
      <div style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Btn variant="primary" onClick={() => toast('Fitur tambah pengguna')}>+ Tambah Data</Btn>
          <Btn variant="outline" onClick={() => toast('Import CSV pengguna')}>↑ Import CSV</Btn>
          <SearchInput placeholder="Cari nomor transaksi..." value={search} onChange={setSearch} />
        </div>

        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'var(--green-900)' }}>
                {['Nomor Transaksi (Asli)', 'Encoded User ID', 'Frekuensi Order', 'Status', 'Aksi'].map(h => (
                  <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gold-200)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.encodedId} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                  <td style={{ padding: '11px 14px', fontWeight: 500 }}>{r.transaksi}</td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="green">{r.encodedId}</Tag></td>
                  <td style={{ padding: '11px 14px', color: 'var(--text-secondary)' }}>{r.frekuensi}x</td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="gold">{r.status}</Tag></td>
                  <td style={{ padding: '11px 14px' }}>
                    <ActionBtns onEdit={() => toast(`Edit pengguna ${r.transaksi}`)} onDelete={() => toast(`Hapus pengguna ${r.transaksi}`)} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>Tidak ada data ditemukan</td></tr>
              )}
            </tbody>
          </table>
          <div style={{ padding: '10px 16px', fontSize: '11.5px', color: 'var(--text-muted)', borderTop: '1px solid var(--gray-100)' }}>
            Menampilkan {filtered.length} dari 1.211 pengguna terdaftar
          </div>
        </div>
      </div>
    </div>
  );
}

export function MenuPage() {
  const [search, setSearch] = useState('');
  const toast = useToast();

  const filtered = menuData.filter(r =>
    r.nama.toLowerCase().includes(search.toLowerCase()) ||
    r.kode.toLowerCase().includes(search.toLowerCase()) ||
    String(r.encodedId).includes(search)
  );

  return (
    <div className="animate-fade-in">
      <PageHeader title="Data Menu" sub="Katalog produk dengan encoded item ID untuk model NCF" badge badgeText="207 item" />
      <div style={{ padding: '24px 28px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Btn variant="primary" onClick={() => toast('Tambah menu baru')}>+ Tambah Menu</Btn>
          <Btn variant="outline" onClick={() => toast('Import CSV menu')}>↑ Import CSV</Btn>
          <SearchInput placeholder="Cari nama menu..." value={search} onChange={setSearch} />
        </div>

        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'var(--green-900)' }}>
                {['', 'Nama Produk (Asli)', 'Kode Produk', 'Encoded Item ID', 'Kategori', 'Aksi'].map(h => (
                  <th key={h} style={{ padding: '11px 14px', textAlign: 'left', fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--gold-200)', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => (
                <tr key={r.encodedId} style={{ borderBottom: i < filtered.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                  <td style={{ padding: '11px 14px', fontSize: '20px' }}>{r.emoji}</td>
                  <td style={{ padding: '11px 14px', fontWeight: 500 }}>{r.nama}</td>
                  <td style={{ padding: '11px 14px' }}>
                    <code style={{ fontSize: '11.5px', background: 'var(--gray-100)', padding: '2px 7px', borderRadius: '4px' }}>{r.kode}</code>
                  </td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="green">{r.encodedId}</Tag></td>
                  <td style={{ padding: '11px 14px' }}><Tag variant="gray">{r.kategori}</Tag></td>
                  <td style={{ padding: '11px 14px' }}>
                    <ActionBtns onEdit={() => toast(`Edit menu ${r.nama}`)} onDelete={() => toast(`Hapus menu ${r.nama}`)} />
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>Tidak ada data ditemukan</td></tr>
              )}
            </tbody>
          </table>
          <div style={{ padding: '10px 16px', fontSize: '11.5px', color: 'var(--text-muted)', borderTop: '1px solid var(--gray-100)' }}>
            Menampilkan {filtered.length} dari 207 menu terdaftar
          </div>
        </div>
      </div>
    </div>
  );
}
