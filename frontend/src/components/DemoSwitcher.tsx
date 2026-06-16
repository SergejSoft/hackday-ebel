import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { useSession } from '../state/SessionContext';

// Floating control for the live demo: flip between onboarding variants and jump
// to the reception (admin) view. Intended for the showcase, not production.
export function DemoSwitcher() {
  const { scenario, setScenario, uiVersion, setUiVersion } = useSession();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div style={{ position: 'fixed', right: 14, bottom: 84, zIndex: 50, maxWidth: 'var(--max-w)' }}>
      {open && (
        <div
          className="card"
          style={{
            position: 'absolute',
            right: 0,
            bottom: 60,
            width: 230,
            padding: 12,
            boxShadow: 'var(--shadow-floating)',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--c-text-tertiary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Demo-Steuerung
          </div>
          <div style={{ display: 'flex', gap: 6, margin: '10px 0' }}>
            {(['web', 'app'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setScenario(s)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 12.5,
                  background: scenario === s ? 'var(--c-primary)' : 'var(--c-surface-alt)',
                  color: scenario === s ? '#fff' : 'var(--c-text-secondary)',
                }}
              >
                {s === 'web' ? 'Web-First' : 'App-First'}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--c-text-tertiary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
            UI-Version
          </div>
          <div style={{ display: 'flex', gap: 6, margin: '10px 0' }}>
            {(['v1', 'v2'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setUiVersion(v)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 12.5,
                  background: uiVersion === v ? 'var(--c-primary)' : 'var(--c-surface-alt)',
                  color: uiVersion === v ? '#fff' : 'var(--c-text-secondary)',
                }}
              >
                {v === 'v1' ? 'Aktuell' : 'Neu'}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setOpen(false);
              navigate('/admin');
            }}
            className="btn btn-secondary"
            style={{ padding: '10px', fontSize: 13 }}
          >
            <Icon name="qr" size={16} /> Rezeption / Einladung
          </button>
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Demo-Steuerung"
        style={{
          width: 52,
          height: 52,
          borderRadius: '50%',
          background: '#1B1B1F',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-floating)',
        }}
      >
        <Icon name={open ? 'chevronRight' : 'sparkles'} size={22} style={{ transform: open ? 'rotate(90deg)' : 'none' }} />
      </button>
    </div>
  );
}
