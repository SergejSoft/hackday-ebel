import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Icon, type IconName } from '../components/Icon';
import { IconBadge, SectionTitle, Tag, InfoBanner, Accordion } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';
import { useAppPrompt } from '../context/AppPromptContext';
import { useSession } from '../state/SessionContext';

const STORAGE_KEY = 'ebel.packing';

export function Arrival() {
  const { content } = useClinicContent();
  const { arrival } = content;
  const { showPrompt } = useAppPrompt();
  const { uiVersion } = useSession();
  const packingPromptShown = useRef(false);
  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  });

  const toggle = (i: number) => {
    const next = { ...checked, [i]: !checked[i] };
    setChecked(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const doneCount = Object.values(checked).filter(Boolean).length;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(arrival.mapQuery)}&output=embed`;

  useEffect(() => {
    const allPacked =
      arrival.packingList.length > 0 && doneCount === arrival.packingList.length;
    if (uiVersion === 'v2' && allPacked && !packingPromptShown.current) {
      packingPromptShown.current = true;
      showPrompt('packing-complete');
    }
  }, [doneCount, arrival.packingList.length, uiVersion, showPrompt]);

  return (
    <AppShell title="Anreise & Parken" showBack>
      {/* Map */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <iframe
          title="Karte zur Klinik"
          src={mapSrc}
          style={{ width: '100%', height: 180, border: 0, display: 'block' }}
          loading="lazy"
        />
        <div style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconBadge name="mapPin" tone="primary" size={38} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{arrival.address}</div>
          </div>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(arrival.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ width: 'auto', padding: '10px 14px', fontSize: 14 }}
          >
            Route
          </a>
        </div>
      </div>

      <p style={{ marginTop: 14, color: 'var(--c-text-secondary)', fontSize: 14 }}>{arrival.intro}</p>

      {/* Directions */}
      <SectionTitle>So erreichen Sie uns</SectionTitle>
      <div style={{ display: 'grid', gap: 10 }}>
        {arrival.directions.map((d) => (
          <div key={d.mode} className="card" style={{ display: 'flex', gap: 12 }}>
            <IconBadge name={d.icon as IconName} tone="teal" size={40} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{d.mode}</div>
              <div style={{ fontSize: 13, color: 'var(--c-text-secondary)', marginTop: 2 }}>{d.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Parking */}
      <SectionTitle>Parken</SectionTitle>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <IconBadge name="parking" tone="primary" />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700 }}>Parken an der Klinik</div>
            <div style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>{arrival.parking.intro}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <div style={{ flex: 1, background: 'var(--c-surface-alt)', borderRadius: 'var(--r-md)', padding: 12 }}>
            <div style={{ fontSize: 12, color: 'var(--c-text-tertiary)' }}>Tagessatz</div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{arrival.parking.pricePerDay}</div>
          </div>
          <div style={{ flex: 1, background: 'var(--c-surface-alt)', borderRadius: 'var(--r-md)', padding: 12 }}>
            <div style={{ fontSize: 12, color: 'var(--c-text-tertiary)' }}>Wochensatz</div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>{arrival.parking.priceWeek}</div>
          </div>
        </div>
        <InfoBanner tone="success">{arrival.parking.note}</InfoBanner>
        {arrival.parking.bookingComingSoon && (
          <button
            disabled
            className="btn"
            style={{ marginTop: 12, background: 'var(--c-surface-alt)', color: 'var(--c-text-tertiary)', cursor: 'not-allowed' }}
          >
            <Icon name="calendar" size={18} /> Parkplatz reservieren - bald verfuegbar
          </button>
        )}
      </div>

      {/* Before rehab */}
      <SectionTitle>Vor der Reha</SectionTitle>
      {arrival.beforeRehab.map((b) => (
        <Accordion key={b.title} title={b.title} icon="info">
          {b.text}
        </Accordion>
      ))}

      {/* Packing checklist */}
      <SectionTitle
        action={<Tag tone={doneCount === arrival.packingList.length ? 'success' : 'neutral'}>{doneCount}/{arrival.packingList.length}</Tag>}
      >
        Checkliste zum Packen
      </SectionTitle>
      <div className="card" style={{ display: 'grid', gap: 4 }}>
        {arrival.packingList.map((item, i) => (
          <button
            key={item}
            onClick={() => toggle(i)}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 4px', textAlign: 'left' }}
          >
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: 8,
                border: checked[i] ? 'none' : '2px solid var(--c-border)',
                background: checked[i] ? 'var(--c-teal)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {checked[i] && <Icon name="check" size={15} color="#fff" strokeWidth={3} />}
            </span>
            <span
              style={{
                fontSize: 14,
                color: checked[i] ? 'var(--c-text-tertiary)' : 'var(--c-text)',
                textDecoration: checked[i] ? 'line-through' : 'none',
              }}
            >
              {item}
            </span>
          </button>
        ))}
      </div>

      <Link to="/fragebogen" className="btn" style={{ marginTop: 20 }}>
        <Icon name="clipboard" size={18} /> Aufnahme-Fragebogen ausfuellen
      </Link>
    </AppShell>
  );
}
