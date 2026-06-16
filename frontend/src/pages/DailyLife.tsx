import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, type IconName } from '../components/Icon';
import { IconBadge, SectionTitle, Tag, InfoBanner } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';
import type { MealItem } from '../content/types';

type TabKey = 'meals' | 'activities';

function tagTone(tag: string): 'teal' | 'accent' | 'neutral' {
  const t = tag.toLowerCase();
  if (t.includes('veg')) return 'teal';
  if (t.includes('fisch') || t.includes('buffet')) return 'accent';
  return 'neutral';
}

function MealRow({ items }: { items: MealItem[] }) {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {items.map((m) => (
        <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ flex: 1, fontSize: 14 }}>{m.name}</span>
          {m.tags.map((t) => (
            <Tag key={t} tone={tagTone(t)}>
              {t}
            </Tag>
          ))}
        </div>
      ))}
    </div>
  );
}

export function DailyLife() {
  const { content } = useClinicContent();
  const [tab, setTab] = useState<TabKey>('meals');
  const [dayIdx, setDayIdx] = useState(0);
  const [ordered, setOrdered] = useState<Record<string, boolean>>({});

  const day = content.mealPlan[dayIdx];
  const meals: { key: string; label: string; icon: IconName; items: MealItem[] }[] = [
    { key: 'breakfast', label: 'Fruehstueck', icon: 'utensils', items: day.breakfast },
    { key: 'lunch', label: 'Mittagessen', icon: 'forkKnife', items: day.lunch },
    { key: 'dinner', label: 'Abendessen', icon: 'utensils', items: day.dinner },
  ];

  return (
    <AppShell title="Klinik-Alltag" showBack>
      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: 6,
          background: 'var(--c-surface-alt)',
          padding: 5,
          borderRadius: 'var(--r-pill, 999px)',
        }}
      >
        {(['meals', 'activities'] as TabKey[]).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            style={{
              flex: 1,
              padding: '10px 0',
              borderRadius: 999,
              fontWeight: 700,
              fontSize: 14,
              background: tab === k ? 'var(--c-surface)' : 'transparent',
              color: tab === k ? 'var(--c-primary)' : 'var(--c-text-tertiary)',
              boxShadow: tab === k ? 'var(--shadow-card)' : 'none',
            }}
          >
            {k === 'meals' ? 'Speiseplan' : 'Freizeit'}
          </button>
        ))}
      </div>

      {tab === 'meals' && (
        <>
          {/* Day switch */}
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            {content.mealPlan.map((d, i) => (
              <button
                key={d.day}
                onClick={() => setDayIdx(i)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  borderRadius: 'var(--r-md)',
                  fontWeight: 700,
                  fontSize: 14,
                  background: dayIdx === i ? 'var(--c-primary)' : 'var(--c-surface)',
                  color: dayIdx === i ? '#fff' : 'var(--c-text-secondary)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {d.day}
              </button>
            ))}
          </div>

          {meals.map((m) => (
            <div key={m.key} className="card" style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <IconBadge name={m.icon} tone="accent" size={36} />
                <h3 style={{ fontSize: 15, flex: 1 }}>{m.label}</h3>
                <button
                  onClick={() => setOrdered((o) => ({ ...o, [`${dayIdx}-${m.key}`]: !o[`${dayIdx}-${m.key}`] }))}
                  className="tag"
                  style={{
                    background: ordered[`${dayIdx}-${m.key}`] ? 'var(--c-teal)' : 'var(--c-primary-container)',
                    color: ordered[`${dayIdx}-${m.key}`] ? '#fff' : 'var(--c-primary-dark)',
                    padding: '6px 12px',
                  }}
                >
                  {ordered[`${dayIdx}-${m.key}`] ? (
                    <>
                      <Icon name="check" size={14} strokeWidth={3} /> Bestellt
                    </>
                  ) : (
                    'Vorbestellen'
                  )}
                </button>
              </div>
              <MealRow items={m.items} />
            </div>
          ))}

          <div style={{ marginTop: 12 }}>
            <InfoBanner tone="info">
              Menue-Vorbestellung ist eine Demo. In der finalen Version wird die Bestellung an die Klinikkueche uebermittelt.
            </InfoBanner>
          </div>
        </>
      )}

      {tab === 'activities' && (
        <>
          <SectionTitle>Freizeit & Abendprogramm</SectionTitle>
          <div style={{ display: 'grid', gap: 10 }}>
            {content.activities.map((a) => (
              <div key={a.id} className="card" style={{ display: 'flex', gap: 12 }}>
                <IconBadge name={a.icon as IconName} tone="teal" />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 14.5, flex: 1 }}>{a.title}</span>
                    <Tag tone="primary">{a.category}</Tag>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--c-text-secondary)', marginTop: 4 }}>{a.description}</p>
                  <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12.5, color: 'var(--c-text-tertiary)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Icon name="clock" size={14} /> {a.time}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Icon name="mapPin" size={14} /> {a.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </AppShell>
  );
}
