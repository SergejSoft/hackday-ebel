import { useState, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

export function SectionTitle({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '20px 2px 10px',
      }}
    >
      <h2 style={{ fontSize: 18 }}>{children}</h2>
      {action}
    </div>
  );
}

export function Tag({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'teal' | 'primary' | 'accent' | 'success' | 'warning';
}) {
  const tones: Record<string, { bg: string; fg: string }> = {
    neutral: { bg: 'var(--c-surface-alt)', fg: 'var(--c-text-secondary)' },
    teal: { bg: 'var(--c-teal-container)', fg: 'var(--c-teal-dark)' },
    primary: { bg: 'var(--c-primary-container)', fg: 'var(--c-primary-dark)' },
    accent: { bg: 'var(--c-accent-container)', fg: '#755B00' },
    success: { bg: 'var(--c-success-bg)', fg: 'var(--c-success)' },
    warning: { bg: 'var(--c-warning-bg)', fg: '#8a5a00' },
  };
  const c = tones[tone];
  return (
    <span className="tag" style={{ background: c.bg, color: c.fg }}>
      {children}
    </span>
  );
}

export function IconBadge({
  name,
  tone = 'primary',
  size = 44,
}: {
  name: IconName;
  tone?: 'primary' | 'teal' | 'accent';
  size?: number;
}) {
  const tones: Record<string, { bg: string; fg: string }> = {
    primary: { bg: 'var(--c-primary-container)', fg: 'var(--c-primary)' },
    teal: { bg: 'var(--c-teal-container)', fg: 'var(--c-teal-dark)' },
    accent: { bg: 'var(--c-accent-container)', fg: '#8a6a00' },
  };
  const c = tones[tone];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 13,
        background: c.bg,
        color: c.fg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon name={name} size={Math.round(size * 0.5)} />
    </div>
  );
}

export function Accordion({
  title,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  icon?: IconName;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 10 }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: 16,
          textAlign: 'left',
        }}
      >
        {icon && <IconBadge name={icon} tone="teal" size={38} />}
        <span style={{ flex: 1, fontWeight: 700, fontSize: 15 }}>{title}</span>
        <Icon
          name="chevronRight"
          size={20}
          color="var(--c-text-tertiary)"
          style={{
            transform: open ? 'rotate(90deg)' : 'none',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>
      {open && (
        <div style={{ padding: '0 16px 16px', color: 'var(--c-text-secondary)', fontSize: 14 }}>
          {children}
        </div>
      )}
    </div>
  );
}

export function InfoBanner({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'warning' | 'success';
  children: ReactNode;
}) {
  const tones = {
    info: { bg: 'var(--c-info-bg)', fg: 'var(--c-primary-dark)' },
    warning: { bg: 'var(--c-warning-bg)', fg: '#8a5a00' },
    success: { bg: 'var(--c-success-bg)', fg: 'var(--c-success)' },
  } as const;
  const c = tones[tone];
  return (
    <div
      style={{
        background: c.bg,
        color: c.fg,
        borderRadius: 'var(--r-md)',
        padding: '12px 14px',
        fontSize: 13.5,
        fontWeight: 600,
        display: 'flex',
        gap: 10,
      }}
    >
      <Icon name={tone === 'warning' ? 'bell' : 'info'} size={18} style={{ flexShrink: 0, marginTop: 1 }} />
      <span>{children}</span>
    </div>
  );
}
