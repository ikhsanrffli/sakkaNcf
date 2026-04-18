import { useState } from 'react';
import './styles/global.css';

import { ToastProvider } from './components/ToastProvider';
import Sidebar           from './components/Sidebar';
import LoginPage         from './pages/LoginPage';
import DashboardPage     from './pages/DashboardPage';
import { PenggunaPage, MenuPage } from './pages/DataPages';
import InteraksiPage     from './pages/InteraksiPage';
import RekomendasiPage   from './pages/RekomendasiPage';

const PAGES = {
  dashboard:   DashboardPage,
  pengguna:    PenggunaPage,
  menu:        MenuPage,
  interaksi:   InteraksiPage,
  rekomendasi: RekomendasiPage,
};

export default function App() {
  const [loggedIn,   setLoggedIn]   = useState(false);
  const [activePage, setActivePage] = useState('dashboard');

  if (!loggedIn) {
    return (
      <ToastProvider>
        <LoginPage onLogin={() => setLoggedIn(true)} />
      </ToastProvider>
    );
  }

  const PageComponent = PAGES[activePage] || DashboardPage;

  return (
    <ToastProvider>
      <div style={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          onLogout={() => { setLoggedIn(false); setActivePage('dashboard'); }}
        />
        <main style={{ marginLeft: 'var(--sidebar-w)', flex: 1, background: 'var(--off-white)', minHeight: '100vh' }}>
          <PageComponent />
        </main>
      </div>
    </ToastProvider>
  );
}
