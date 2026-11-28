import { useState } from 'react';

const LINKS = ['Dashboard', 'Sessions', 'Students', 'Reports', 'Settings'];

export default function Sidebar({ open, onNavigate }) {
  const [active, setActive] = useState('Dashboard');

  return (
    <nav className={`sidebar${open ? ' open' : ''}`} aria-label="Main">
      {LINKS.map(name => (
        <a
          key={name}
          href={`#${name.toLowerCase()}`}
          aria-current={name === active ? 'page' : undefined}
          onClick={() => { setActive(name); onNavigate(); }}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}
