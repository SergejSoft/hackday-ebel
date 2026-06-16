import { useState } from 'react';
import { Icon } from '../Icon';
import { useClinicContent } from '../../content/useClinicContent';

const DISMISS_KEY = 'ebel.v2.mobileBanner.dismissed';

export function MobileAppBanner() {
  const { content } = useClinicContent();
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (hidden) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
    setHidden(true);
  };

  return (
    <div className="v2-mobile-banner" role="region" aria-label="App-Hinweis">
      <div className="v2-mobile-banner__inner">
        <div className="v2-mobile-banner__icon">
          <Icon name="download" size={20} />
        </div>
        <div className="v2-mobile-banner__copy">
          <strong>Fuer unterwegs</strong>
          <span>App laden und Vorbereitung mitnehmen</span>
        </div>
        <a
          href={content.playStoreUrl}
          target="_blank"
          rel="noreferrer"
          className="v2-mobile-banner__btn"
        >
          Laden
        </a>
        <button type="button" className="v2-mobile-banner__close" onClick={dismiss} aria-label="Schliessen">
          <Icon name="chevronRight" size={18} style={{ transform: 'rotate(-90deg)' }} />
        </button>
      </div>
    </div>
  );
}
