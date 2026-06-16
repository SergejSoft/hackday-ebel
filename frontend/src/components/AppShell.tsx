import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { useSession } from '../state/SessionContext';

interface NavItem {
  to: string;
  label: string;
  icon: IconName;
}

const NAV: NavItem[] = [
  { to: '/', label: 'Start', icon: 'home' },
  { to: '/anreise', label: 'Anreise', icon: 'car' },
  { to: '/wegweiser', label: 'Wegweiser', icon: 'compass' },
  { to: '/alltag', label: 'Alltag', icon: 'sparkles' },
];

interface AppShellProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
}

export function AppShell({ children, title, showBack }: AppShellProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { invite } = useSession();
  const isHome = location.pathname === '/';

  return (
    <div className="app-frame">
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--c-border)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          minHeight: 56,
        }}
      >
        {showBack && !isHome ? (
          <button
            onClick={() => navigate(-1)}
            aria-label="Zurueck"
            style={{ display: 'flex', alignItems: 'center', padding: 4, color: 'var(--c-text)' }}
          >
            <Icon name="arrowLeft" size={24} />
          </button>
        ) : (
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: 'linear-gradient(135deg,#2750DA,#21BEBA)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: 16,
              flexShrink: 0,
            }}
          >
            +
          </div>
        )}
        <div style={{ overflow: 'hidden' }}>
          <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>
            {title ?? 'Ebel Kliniken'}
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'var(--c-text-tertiary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {invite.patientName
              ? `Willkommen, ${invite.patientName}`
              : 'Moorbad Bad Doberan'}
          </div>
        </div>
      </header>

      <main className="screen">{children}</main>

      <nav
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: 'var(--max-w)',
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--c-border)',
          display: 'flex',
          padding: '8px 8px calc(8px + env(safe-area-inset-bottom))',
          zIndex: 20,
        }}
      >
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '6px 0',
              color: isActive ? 'var(--c-primary)' : 'var(--c-text-tertiary)',
              fontWeight: isActive ? 700 : 600,
              fontSize: 11,
            })}
          >
            {({ isActive }) => (
              <>
                <Icon name={item.icon} size={22} strokeWidth={isActive ? 2.4 : 2} />
                {item.label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
