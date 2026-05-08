import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '⚡ Home' },
  { to: '/leads', label: '🎯 Leads' },
  { to: '/emails', label: '✉️ Emails' },
  { to: '/payments', label: '💰 Payments' },
];

export default function Navbar() {
  return (
    <nav style={{
      background: '#0f172a',
      borderBottom: '1px solid #1e293b',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 900,
        margin: '0 auto',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 52,
      }}>
        <span style={{ fontWeight: 700, fontSize: 15, color: '#3b82f6' }}>
          LeadGen AI
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#3b82f6' : '#94a3b8',
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: isActive ? 700 : 400,
                padding: '6px 10px',
                borderRadius: 8,
                background: isActive ? '#1e3a5f' : 'transparent',
              })}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
