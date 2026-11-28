import { useState } from 'react';
import SystemBanner from './components/SystemBanner.jsx';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import SessionCard from './components/SessionCard.jsx';
import { sessions } from './data/sessions.js';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'RollCall AI';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <SystemBanner />
      <div className="shell">
        <Navbar appName={APP_NAME} user={{ name: 'Teacher' }} onMenu={() => setMenuOpen(o => !o)} />
        <Sidebar open={menuOpen} onNavigate={() => setMenuOpen(false)} />
        <main className="main">
          <h1>Today’s sessions</h1>
          <p className="sub">{sessions.length} classes scheduled. Mark attendance before the day ends.</p>
          <section className="cards">
            {sessions.map(s => <SessionCard key={s.id} session={s} />)}
          </section>
        </main>
      </div>
    </>
  );
}
