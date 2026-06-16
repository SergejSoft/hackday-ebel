import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Scenario = 'web' | 'app';
export type UiVersion = 'v1' | 'v2';

interface Invite {
  /** opaque demo token from the invite link */
  token: string | null;
  /** patient first name, if encoded in the link (?name=) */
  patientName: string | null;
}

interface SessionValue {
  scenario: Scenario;
  setScenario: (s: Scenario) => void;
  uiVersion: UiVersion;
  setUiVersion: (v: UiVersion) => void;
  invite: Invite;
}

const SessionContext = createContext<SessionValue | null>(null);

const STORAGE_KEY = 'ebel.scenario';
const UI_STORAGE_KEY = 'ebel.uiVersion';

function readInvite(): Invite {
  if (typeof window === 'undefined') return { token: null, patientName: null };
  const params = new URLSearchParams(window.location.search);
  return {
    token: params.get('t'),
    patientName: params.get('name'),
  };
}

function readUiVersion(): UiVersion {
  if (typeof window === 'undefined') return 'v1';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('ui');
  if (fromQuery === 'v1' || fromQuery === 'v2') return fromQuery;

  try {
    const stored = localStorage.getItem(UI_STORAGE_KEY);
    return stored === 'v2' ? 'v2' : 'v1';
  } catch {
    return 'v1';
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenarioState] = useState<Scenario>(() => {
    const stored = (typeof localStorage !== 'undefined' &&
      localStorage.getItem(STORAGE_KEY)) as Scenario | null;
    return stored === 'app' ? 'app' : 'web';
  });
  const [uiVersion, setUiVersionState] = useState<UiVersion>(readUiVersion);

  const invite = useMemo(readInvite, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, scenario);
    } catch {
      /* ignore */
    }
  }, [scenario]);

  useEffect(() => {
    try {
      localStorage.setItem(UI_STORAGE_KEY, uiVersion);
    } catch {
      /* ignore */
    }
  }, [uiVersion]);

  const value = useMemo<SessionValue>(
    () => ({
      scenario,
      setScenario: setScenarioState,
      uiVersion,
      setUiVersion: setUiVersionState,
      invite,
    }),
    [scenario, uiVersion, invite],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
