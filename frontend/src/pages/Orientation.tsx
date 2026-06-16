import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, type IconName } from '../components/Icon';
import { IconBadge, SectionTitle, Tag } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';

export function Orientation() {
  const { content } = useClinicContent();
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(content.wiki[0]?.id ?? null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return content.wiki;
    return content.wiki.filter(
      (e) =>
        e.question.toLowerCase().includes(q) ||
        e.answer.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query, content.wiki]);

  return (
    <AppShell title="Wegweiser" showBack>
      <div
        style={{
          background: 'linear-gradient(135deg,#2750DA,#21BEBA)',
          color: '#fff',
          borderRadius: 'var(--r-lg)',
          padding: '18px 18px 20px',
        }}
      >
        <h2 style={{ fontSize: 19 }}>Wo, wer, was?</h2>
        <p style={{ fontSize: 13.5, opacity: 0.95, marginTop: 6 }}>
          Die wichtigsten Antworten fuer Ihre ersten Tage - das kleine Klinik-Wiki.
        </p>
      </div>

      {/* Search */}
      <div
        className="card"
        style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, padding: '10px 14px' }}
      >
        <Icon name="info" size={18} color="var(--c-text-tertiary)" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Suchen, z. B. Ankunft, Essen, Moor ..."
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent' }}
        />
      </div>

      <SectionTitle>{filtered.length} Themen</SectionTitle>
      <div style={{ display: 'grid', gap: 10 }}>
        {filtered.map((entry) => {
          const open = openId === entry.id;
          return (
            <div key={entry.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <button
                onClick={() => setOpenId(open ? null : entry.id)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: 16, textAlign: 'left' }}
              >
                <IconBadge name={entry.icon as IconName} tone="teal" size={40} />
                <span style={{ flex: 1, fontWeight: 700, fontSize: 14.5 }}>{entry.question}</span>
                <Icon
                  name="chevronRight"
                  size={20}
                  color="var(--c-text-tertiary)"
                  style={{ transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s ease' }}
                />
              </button>
              {open && (
                <div style={{ padding: '0 16px 16px' }}>
                  <p style={{ fontSize: 14, color: 'var(--c-text-secondary)' }}>{entry.answer}</p>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                    {entry.tags.map((t) => (
                      <Tag key={t} tone="primary">
                        {t}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--c-text-tertiary)', padding: 20 }}>
            Keine Treffer. Rufen Sie uns gern an: {content.servicePhone}
          </p>
        )}
      </div>
    </AppShell>
  );
}
