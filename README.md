# Sakka Base — Sistem Rekomendasi Menu NCF

Antarmuka admin untuk sistem rekomendasi menu kafe menggunakan
Neural Collaborative Filtering (NCF).

## Tema Warna
- **Hijau Tua** (#0D2818 – #267044) → Background, sidebar, header tabel
- **Putih / Off-white** (#FFFFFF / #F8FAF9) → Kartu, konten utama
- **Emas** (#E8B030 – #F5C84A) → Aksen, skor rekomendasi, garis dekorasi

## Struktur Project

```
sakka-base/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── mockData.js          # Data dummy (user, menu, interaksi, rekomendasi)
│   ├── styles/
│   │   └── global.css           # Design tokens & animasi global
│   ├── components/
│   │   ├── Sidebar.jsx          # Navigasi kiri
│   │   ├── ToastProvider.jsx    # Notifikasi global
│   │   └── UI.jsx               # Komponen reusable (Btn, Tag, Card, dll)
│   ├── pages/
│   │   ├── LoginPage.jsx        # Halaman login admin
│   │   ├── DashboardPage.jsx    # Beranda + statistik + bar chart
│   │   ├── DataPages.jsx        # Pengguna & Menu management
│   │   ├── InteraksiPage.jsx    # Data pemesanan + train model
│   │   └── RekomendasiPage.jsx  # Hasil rekomendasi NCF
│   ├── App.jsx                  # Root component + routing
│   └── index.js                 # Entry point
└── package.json
```

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd sakka-base

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm start
```

Buka browser di **http://localhost:3000**

## Login Demo
- **Username:** `admin`
- **Password:** `admin123`

## Halaman yang Tersedia

| Halaman | Path (activePage) | Fitur |
|---|---|---|
| Beranda | `dashboard` | Stat cards, bar chart, info model |
| Data Pengguna | `pengguna` | Tabel user + search + CRUD |
| Data Menu | `menu` | Tabel menu + search + CRUD |
| Data Pemesanan | `interaksi` | Interaksi biner + Generate Negative Samples + Train Model |
| Hasil Rekomendasi | `rekomendasi` | Pilih user + Top-K + kartu skor ŷui |

## Integrasi Backend

Untuk mengganti data dummy dengan backend nyata (Flask/FastAPI),
cukup ganti isi file `src/data/mockData.js` dengan `fetch()` ke API endpoint:

```js
// Contoh: src/hooks/useData.js
import { useState, useEffect } from 'react';

export function useRekomendasi(userId, k) {
  const [data, setData] = useState([]);
  useEffect(() => {
    if (!userId) return;
    fetch(`/api/recommend?user_id=${userId}&top_k=${k}`)
      .then(r => r.json())
      .then(setData);
  }, [userId, k]);
  return data;
}
```
