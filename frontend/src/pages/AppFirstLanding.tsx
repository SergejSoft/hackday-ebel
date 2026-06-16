import { Icon, type IconName } from '../components/Icon';
import { useClinicContent } from '../content/useClinicContent';
import { useSession } from '../state/SessionContext';

const HIGHLIGHTS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'calendar', title: 'Ihr Therapieplan', text: 'Termine, Raeume und Uhrzeiten jederzeit dabei.' },
  { icon: 'leaf', title: 'Uebungen fuer zuhause', text: 'Trainingsvideos, individuell von Ihrem Therapeuten.' },
  { icon: 'message', title: 'Direkter Draht', text: 'Sicher mit Ihrem Behandlungsteam chatten.' },
];

export function AppFirstLanding() {
  const { content } = useClinicContent();
  const { invite, setScenario } = useSession();

  return (
    <div className="app-frame">
      <div
        style={{
          background: 'linear-gradient(165deg,#2750DA,#008582)',
          color: '#fff',
          padding: '40px 24px 32px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: 'rgba(255,255,255,0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px',
            fontSize: 34,
            fontWeight: 800,
          }}
        >
          +
        </div>
        <h1 style={{ fontSize: 25, lineHeight: 1.25 }}>
          {invite.patientName ? `Willkommen, ${invite.patientName}!` : 'Ihre Reha beginnt hier'}
        </h1>
        <p style={{ marginTop: 12, fontSize: 14.5, opacity: 0.95 }}>
          Laden Sie die <strong>{content.clinicShortName}</strong> App, um Ihre Anreise vorzubereiten
          und waehrend der Reha alles dabei zu haben.
        </p>
      </div>

      <main className="screen" style={{ paddingBottom: 32 }}>
        <div style={{ display: 'grid', gap: 12, marginTop: 4 }}>
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  background: 'var(--c-primary-container)',
                  color: 'var(--c-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon name={h.icon} size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{h.title}</div>
                <div style={{ fontSize: 13, color: 'var(--c-text-secondary)' }}>{h.text}</div>
              </div>
            </div>
          ))}
        </div>

        <a href={content.playStoreUrl} target="_blank" rel="noreferrer" className="btn" style={{ marginTop: 24 }}>
          <Icon name="download" size={18} /> App jetzt herunterladen
        </a>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => setScenario('web')}>
          Erst im Browser ansehen
        </button>

        <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--c-text-tertiary)', marginTop: 18 }}>
          Powered by Caspar &middot; {content.clinicName}
        </p>
      </main>
    </div>
  );
}
