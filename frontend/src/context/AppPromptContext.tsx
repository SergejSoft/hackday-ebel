import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AppPromptMilestone = 'packing-complete' | 'survey-complete';

interface AppPromptState {
  visible: boolean;
  milestone: AppPromptMilestone | null;
  showPrompt: (milestone: AppPromptMilestone) => void;
  dismissPrompt: () => void;
}

const STORAGE_PREFIX = 'ebel.v2.prompt.';

const AppPromptContext = createContext<AppPromptState | null>(null);

function wasDismissed(milestone: AppPromptMilestone): boolean {
  try {
    return localStorage.getItem(`${STORAGE_PREFIX}${milestone}`) === 'dismissed';
  } catch {
    return false;
  }
}

function markDismissed(milestone: AppPromptMilestone) {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${milestone}`, 'dismissed');
  } catch {
    /* ignore */
  }
}

export function AppPromptProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [milestone, setMilestone] = useState<AppPromptMilestone | null>(null);

  const showPrompt = useCallback((m: AppPromptMilestone) => {
    if (wasDismissed(m)) return;
    setMilestone(m);
    setVisible(true);
  }, []);

  const dismissPrompt = useCallback(() => {
    if (milestone) markDismissed(milestone);
    setVisible(false);
  }, [milestone]);

  const value = useMemo(
    () => ({ visible, milestone, showPrompt, dismissPrompt }),
    [visible, milestone, showPrompt, dismissPrompt],
  );

  return <AppPromptContext.Provider value={value}>{children}</AppPromptContext.Provider>;
}

export function useAppPrompt(): AppPromptState {
  const ctx = useContext(AppPromptContext);
  if (!ctx) throw new Error('useAppPrompt must be used within AppPromptProvider');
  return ctx;
}
