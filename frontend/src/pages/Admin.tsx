import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode';
import { Icon } from '../components/Icon';
import { IconBadge, SectionTitle, Tag } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';
import { useSession } from '../state/SessionContext';

function makeToken() {
  return Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
}

export function Admin() {
  const { content } = useClinicContent();
  const { scenario, setScenario } = useSession();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState(makeToken());
  const [qr, setQr] = useState('');
  const [copied, setCopied] = useState(false);

  const inviteUrl = useMemo(() => {
    const base = window.location.origin;
    const params = new URLSearchParams();
    params.set('t', token);
    if (name.trim()) params.set('name', name.trim().split(' ')[0]);
    params.set('flow', scenario);
    return `${base}/?${params.toString()}`;
  }, [token, name, scenario]);

  useEffect(() => {
    QRCode.toDataURL(inviteUrl, {
      width: 320,
      margin: 1,
      color: { dark: '#1B1B1F', light: '#FFFFFF' },
    }).then(setQr);
  }, [inviteUrl]);

  const greeting = name.trim() ? `Hallo ${name.trim().split(' ')[0]}, ` : 'Hallo, ';
  const smsBody = `${greeting}willkommen in der ${content.clinicShortName}. Bereiten Sie Ihre Anreise ganz einfach vor: ${inviteUrl}`;
  const smsHref = `sms:${phone}?&body=${encodeURIComponent(smsBody)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent(
    'Ihre Reha-Vorbereitung - ' + content.clinicShortName,
  )}&body=${encodeURIComponent(smsBody)}`;

  const copy = async () => {
    await navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="app-frame">
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: '#1B1B1F',
          color: '#fff',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Icon name="qr" size={22} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Rezeption - Einladung erstellen</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>Interner Bereich</div>
        </div>
        <Link to="/" style={{ color: '#fff', opacity: 0.8, fontSize: 13 }}>
          Schliessen
        </Link>
      </header>

      <main className="screen" style={{ paddingBottom: 40 }}>
        <SectionTitle>Patientendaten</SectionTitle>
        <div className="card" style={{ display: 'grid', gap: 12 }}>
          <Field label="Name des Patienten">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="z. B. Maria Schulz" style={inputStyle} />
          </Field>
          <Field label="Mobilnummer (fuer SMS)">
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 ..." inputMode="tel" style={inputStyle} />
          </Field>
          <Field label="E-Mail (optional)">
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="patient@example.com" inputMode="email" style={inputStyle} />
          </Field>
        </div>

        <SectionTitle>Onboarding-Variante</SectionTitle>
        <div style={{ display: 'flex', gap: 10 }}>
          {(['web', 'app'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setScenario(s)}
              className="card"
              style={{
                flex: 1,
                textAlign: 'left',
                border: `2px solid ${scenario === s ? 'var(--c-primary)' : 'transparent'}`,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                {s === 'web' ? 'Web-First (PWA)' : 'App-First'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--c-text-secondary)', marginTop: 4 }}>
                {s === 'web'
                  ? 'Voller Onboarding-Inhalt im Browser, Hinweis auf die App.'
                  : 'Kurzer Teaser, dann Download der Ebel App.'}
              </div>
            </button>
          ))}
        </div>

        {/* QR + link */}
        <SectionTitle action={<Tag tone="primary">#{token}</Tag>}>Einladung teilen</SectionTitle>
        <div className="card" style={{ textAlign: 'center' }}>
          {qr && (
            <img
              src={qr}
              alt="QR-Code zur Einladung"
              style={{ width: 220, height: 220, borderRadius: 16, margin: '0 auto' }}
            />
          )}
          <p style={{ fontSize: 12.5, color: 'var(--c-text-tertiary)', marginTop: 8 }}>
            Patient scannt den Code oder erhaelt den Link per SMS/E-Mail.
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--c-surface-alt)',
              borderRadius: 'var(--r-md)',
              padding: '10px 12px',
              marginTop: 12,
            }}
          >
            <span style={{ flex: 1, fontSize: 12.5, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {inviteUrl}
            </span>
            <button onClick={copy} className="tag" style={{ background: 'var(--c-primary-container)', color: 'var(--c-primary-dark)', padding: '6px 10px' }}>
              {copied ? 'Kopiert' : 'Kopieren'}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
          <a href={smsHref} className="btn" style={{ pointerEvents: phone ? 'auto' : 'none', opacity: phone ? 1 : 0.5 }}>
            <Icon name="message" size={18} /> Per SMS senden
          </a>
          <a href={mailHref} className="btn btn-secondary" style={{ pointerEvents: email ? 'auto' : 'none', opacity: email ? 1 : 0.5 }}>
            <Icon name="mail" size={18} /> Per E-Mail senden
          </a>
          <button
            className="btn btn-outline"
            onClick={() => setToken(makeToken())}
          >
            <Icon name="qr" size={18} /> Neuen Code generieren
          </button>
        </div>

        <div className="card" style={{ marginTop: 18, display: 'flex', gap: 12, alignItems: 'center' }}>
          <IconBadge name="info" tone="teal" size={38} />
          <p style={{ fontSize: 12.5, color: 'var(--c-text-secondary)' }}>
            Demo-Hinweis: Der Token ist nicht an ein echtes Patientenkonto gebunden. In Produktion
            erzeugt das Klinik-Backend einen sicheren Einmal-Link.
          </p>
        </div>
      </main>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  borderRadius: 'var(--r-md)',
  border: '1.5px solid var(--c-border)',
  padding: '12px 14px',
  outline: 'none',
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--c-text-secondary)' }}>{label}</span>
      <div style={{ marginTop: 6 }}>{children}</div>
    </label>
  );
}
