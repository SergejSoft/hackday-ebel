import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Icon } from '../components/Icon';
import { Tag } from '../components/ui';
import { useClinicContent } from '../content/useClinicContent';
import { useAppPrompt } from '../context/AppPromptContext';
import { useSession } from '../state/SessionContext';

type Answer = number | string | string[];

export function Survey() {
  const { content } = useClinicContent();
  const navigate = useNavigate();
  const { showPrompt } = useAppPrompt();
  const { uiVersion } = useSession();
  const questions = content.survey;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [done, setDone] = useState(false);

  const q = questions[step];
  const progress = Math.round(((step + (done ? 1 : 0)) / questions.length) * 100);
  const isLast = step === questions.length - 1;

  const setAnswer = (val: Answer) => setAnswers((a) => ({ ...a, [q.id]: val }));

  const toggleMulti = (opt: string) => {
    const cur = (answers[q.id] as string[]) || [];
    setAnswer(cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt]);
  };

  const next = () => {
    if (isLast) {
      setDone(true);
    } else {
      setStep((s) => s + 1);
    }
  };

  const answered =
    answers[q?.id] !== undefined &&
    (q?.type !== 'multi' || (answers[q.id] as string[])?.length > 0) &&
    (q?.type !== 'text' ? true : true); // text is optional

  useEffect(() => {
    if (done && uiVersion === 'v2') {
      showPrompt('survey-complete');
    }
  }, [done, uiVersion, showPrompt]);

  if (done) {
    return (
      <AppShell title="Fragebogen" showBack>
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              background: 'var(--c-teal-container)',
              color: 'var(--c-teal-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}
          >
            <Icon name="check" size={44} strokeWidth={3} />
          </div>
          <h2 style={{ fontSize: 21 }}>Vielen Dank!</h2>
          <p style={{ color: 'var(--c-text-secondary)', marginTop: 10, fontSize: 14.5 }}>
            Ihre Angaben helfen unserem Team, Ihre Reha optimal vorzubereiten. Ihr
            Therapieteam sieht die Antworten vor Ihrer Anreise.
          </p>
          <div className="card" style={{ marginTop: 22, textAlign: 'left' }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Ihre Antworten</div>
            {questions.map((qq) => (
              <div key={qq.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--c-border)' }}>
                <div style={{ fontSize: 12.5, color: 'var(--c-text-tertiary)' }}>{qq.question}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>
                  {formatAnswer(answers[qq.id])}
                </div>
              </div>
            ))}
          </div>
          <button className="btn" style={{ marginTop: 22 }} onClick={() => navigate('/')}>
            Zurueck zur Startseite
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Aufnahme-Fragebogen" showBack>
      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
        <div style={{ flex: 1, height: 8, background: 'var(--c-surface-alt)', borderRadius: 999 }}>
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: 'linear-gradient(90deg,#2750DA,#21BEBA)',
              borderRadius: 999,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--c-text-tertiary)' }}>
          {step + 1}/{questions.length}
        </span>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 18, lineHeight: 1.3 }}>{q.question}</h2>
        {q.helper && (
          <p style={{ fontSize: 13, color: 'var(--c-text-tertiary)', marginTop: 6 }}>{q.helper}</p>
        )}

        <div style={{ marginTop: 18 }}>
          {q.type === 'scale' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {Array.from({ length: 11 }, (_, n) => (
                <button
                  key={n}
                  onClick={() => setAnswer(n)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: 15,
                    background: answers[q.id] === n ? 'var(--c-primary)' : 'var(--c-surface-alt)',
                    color: answers[q.id] === n ? '#fff' : 'var(--c-text)',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          )}

          {(q.type === 'single' || q.type === 'multi') &&
            q.options?.map((opt) => {
              const selected =
                q.type === 'single'
                  ? answers[q.id] === opt
                  : ((answers[q.id] as string[]) || []).includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => (q.type === 'single' ? setAnswer(opt) : toggleMulti(opt))}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '14px 14px',
                    marginBottom: 8,
                    borderRadius: 'var(--r-md)',
                    border: `1.5px solid ${selected ? 'var(--c-primary)' : 'var(--c-border)'}`,
                    background: selected ? 'var(--c-primary-container)' : 'var(--c-surface)',
                    textAlign: 'left',
                    fontWeight: 600,
                    fontSize: 14.5,
                  }}
                >
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: q.type === 'single' ? '50%' : 7,
                      border: selected ? 'none' : '2px solid var(--c-border)',
                      background: selected ? 'var(--c-primary)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {selected && <Icon name="check" size={14} color="#fff" strokeWidth={3} />}
                  </span>
                  {opt}
                </button>
              );
            })}

          {q.type === 'text' && (
            <textarea
              value={(answers[q.id] as string) || ''}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Ihre Notiz (optional)"
              rows={4}
              style={{
                width: '100%',
                borderRadius: 'var(--r-md)',
                border: '1.5px solid var(--c-border)',
                padding: 12,
                resize: 'vertical',
                outline: 'none',
              }}
            />
          )}
        </div>
      </div>

      {q.type === 'multi' && (
        <p style={{ fontSize: 12, color: 'var(--c-text-tertiary)', marginTop: 10, textAlign: 'center' }}>
          Mehrfachauswahl moeglich
        </p>
      )}

      <button
        className="btn"
        style={{ marginTop: 18, opacity: answered || q.type === 'text' ? 1 : 0.5 }}
        disabled={!answered && q.type !== 'text'}
        onClick={next}
      >
        {isLast ? 'Absenden' : 'Weiter'}
        {!isLast && <Icon name="chevronRight" size={18} />}
      </button>
      <p style={{ textAlign: 'center', marginTop: 12 }}>
        <Tag tone="success">Verschluesselt &amp; vertraulich</Tag>
      </p>
    </AppShell>
  );
}

function formatAnswer(a: Answer | undefined): string {
  if (a === undefined || a === '') return '-';
  if (Array.isArray(a)) return a.join(', ');
  return String(a);
}
