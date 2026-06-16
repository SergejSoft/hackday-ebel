import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Icon, type IconName } from '../Icon';
import { useClinicContent } from '../../content/useClinicContent';

const HIGHLIGHTS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'calendar', title: 'Therapieplan', text: 'Termine und Raeume immer dabei.' },
  { icon: 'leaf', title: 'Uebungen', text: 'Videos von Ihrem Therapeuten.' },
  { icon: 'message', title: 'Chat', text: 'Direkter Draht zum Team.' },
];

export function DesktopSidePanel() {
  const { content } = useClinicContent();
  const [qr, setQr] = useState('');

  useEffect(() => {
    const url = window.location.href;
    QRCode.toDataURL(url, {
      width: 200,
      margin: 1,
      color: { dark: '#1B1B1F', light: '#FFFFFF' },
    }).then(setQr);
  }, []);

  return (
    <aside className="v2-side-panel">
      <div className="v2-side-panel__badge">Caspar App</div>
      <h2 className="v2-side-panel__title">Auf dem Handy weitermachen</h2>
      <p className="v2-side-panel__lead">
        Scannen Sie den Code und oeffnen Sie Ihre Vorbereitung direkt auf dem Smartphone — ideal fuer
        unterwegs zur Klinik.
      </p>

      {qr && (
        <div className="v2-side-panel__qr-wrap">
          <img src={qr} alt="QR-Code: Seite auf dem Handy oeffnen" className="v2-side-panel__qr" />
        </div>
      )}

      <ul className="v2-side-panel__list">
        {HIGHLIGHTS.map((h) => (
          <li key={h.title} className="v2-side-panel__item">
            <span className="v2-side-panel__icon">
              <Icon name={h.icon} size={20} />
            </span>
            <span>
              <strong>{h.title}</strong>
              <span className="v2-side-panel__item-text">{h.text}</span>
            </span>
          </li>
        ))}
      </ul>

      <a
        href={content.playStoreUrl}
        target="_blank"
        rel="noreferrer"
        className="btn v2-side-panel__cta"
      >
        <Icon name="download" size={18} /> {content.clinicShortName} App laden
      </a>
      <p className="v2-side-panel__footnote">
        Ihr Fortschritt (Checkliste, Fragebogen) bleibt in der App erhalten.
      </p>
    </aside>
  );
}
