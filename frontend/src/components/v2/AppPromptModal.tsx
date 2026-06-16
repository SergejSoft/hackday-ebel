import { Icon } from '../Icon';
import { useAppPrompt, type AppPromptMilestone } from '../../context/AppPromptContext';
import { useClinicContent } from '../../content/useClinicContent';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const COPY: Record<
  AppPromptMilestone,
  { title: string; body: string; cta: string }
> = {
  'packing-complete': {
    title: 'Koffer gepackt?',
    body: 'Nehmen Sie Ihre Checkliste und den Rest Ihrer Vorbereitung in die App mit — nichts geht verloren.',
    cta: 'Fortschritt in der App sichern',
  },
  'survey-complete': {
    title: 'Fragebogen abgeschlossen',
    body: 'Ihre Antworten sind gespeichert. In der App haben Sie Therapieplan, Chat und Uebungen immer dabei.',
    cta: 'App herunterladen',
  },
};

export function AppPromptModal() {
  const { visible, milestone, dismissPrompt } = useAppPrompt();
  const { content } = useClinicContent();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (!visible || !milestone) return null;

  const copy = COPY[milestone];

  return (
    <div className="v2-prompt-backdrop" role="dialog" aria-modal="true" aria-labelledby="v2-prompt-title">
      <div className="v2-prompt-card">
        <div className="v2-prompt-icon">
          <Icon name="download" size={28} />
        </div>
        <h2 id="v2-prompt-title" className="v2-prompt-title">
          {copy.title}
        </h2>
        <p className="v2-prompt-body">{copy.body}</p>

        {isDesktop ? (
          <p className="v2-prompt-hint">
            <Icon name="qr" size={16} /> Scannen Sie den QR-Code rechts, um auf dem Handy weiterzumachen.
          </p>
        ) : (
          <a
            href={content.playStoreUrl}
            target="_blank"
            rel="noreferrer"
            className="btn"
            onClick={dismissPrompt}
          >
            <Icon name="download" size={18} /> {copy.cta}
          </a>
        )}

        <button type="button" className="v2-prompt-dismiss" onClick={dismissPrompt}>
          {isDesktop ? 'Verstanden' : 'Spaeter'}
        </button>
      </div>
    </div>
  );
}
