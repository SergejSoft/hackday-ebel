import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Icon, type IconName } from '../components/Icon';
import { IconBadge, SectionTitle, InfoBanner } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';
import { useSession } from '../state/SessionContext';

interface Shortcut {
  to: string;
  label: string;
  sub: string;
  icon: IconName;
  tone: 'primary' | 'teal' | 'accent';
}

const SHORTCUTS: Shortcut[] = [
  { to: '/anreise', label: 'Anreise & Parken', sub: 'Wegbeschreibung, Parken, Checkliste', icon: 'car', tone: 'primary' },
  { to: '/wegweiser', label: 'Wegweiser', sub: 'Wo, wer, was - Ihre erste Orientierung', icon: 'compass', tone: 'teal' },
  { to: '/alltag', label: 'Klinik-Alltag', sub: 'Speiseplan & Freizeitangebote', icon: 'sparkles', tone: 'accent' },
  { to: '/fragebogen', label: 'Aufnahme-Fragebogen', sub: 'Schon vor der Anreise ausfuellen', icon: 'clipboard', tone: 'primary' },
];

export function Home() {
  const { content, source } = useClinicContent();
  const { invite } = useSession();

  return (
    <AppShell>
      {/* Hero */}
      <section
        style={{
          borderRadius: 'var(--r-xl)',
          overflow: 'hidden',
          position: 'relative',
          color: '#fff',
          boxShadow: 'var(--shadow-floating)',
        }}
      >
        <img
          src={content.heroImage}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div
          style={{
            position: 'relative',
            background:
              'linear-gradient(160deg, rgba(39,80,218,0.82), rgba(0,133,130,0.78))',
            padding: '22px 20px 24px',
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              opacity: 0.9,
            }}
          >
            Reha-Onboarding
          </span>
          <h1 style={{ fontSize: 23, marginTop: 8, lineHeight: 1.25 }}>
            {invite.patientName ? `Schoen, dass Sie da sind, ${invite.patientName}!` : content.clinicShortName}
          </h1>
          <p style={{ marginTop: 8, fontSize: 14, opacity: 0.95 }}>{content.tagline}</p>
        </div>
      </section>

      {source === 'fallback' && (
        <div style={{ marginTop: 14 }}>
          <InfoBanner tone="info">
            Inhalte als lokale Demo-Daten geladen. Sobald die Storyblok-Story
            <code style={{ margin: '0 4px' }}>moorbad/onboarding</code> existiert, werden sie automatisch genutzt.
          </InfoBanner>
        </div>
      )}

      <SectionTitle>Was moechten Sie vorbereiten?</SectionTitle>
      <div style={{ display: 'grid', gap: 12 }}>
        {SHORTCUTS.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="card"
            style={{ display: 'flex', alignItems: 'center', gap: 14 }}
          >
            <IconBadge name={s.icon} tone={s.tone} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{s.label}</div>
              <div style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>{s.sub}</div>
            </div>
            <Icon name="chevronRight" size={20} color="var(--c-text-tertiary)" />
          </Link>
        ))}
      </div>

      {/* Service contact */}
      <SectionTitle>Sie haben Fragen?</SectionTitle>
      <a
        href={`tel:${content.servicePhone.replace(/\s/g, '')}`}
        className="card"
        style={{ display: 'flex', alignItems: 'center', gap: 14 }}
      >
        <IconBadge name="phone" tone="teal" />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Patientenservice</div>
          <div style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>
            {content.servicePhone} &middot; {content.serviceHours}
          </div>
        </div>
        <Icon name="chevronRight" size={20} color="var(--c-text-tertiary)" />
      </a>

      <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--c-text-tertiary)', marginTop: 22 }}>
        {content.clinicName}
      </p>
    </AppShell>
  );
}
