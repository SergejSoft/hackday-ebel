import { useEffect, useState } from 'react';
import type { ClinicContent } from './types';
import { loadClinicContent } from './storyblok';
import { moorbadContent } from './mockContent';

interface ContentState {
  content: ClinicContent;
  source: 'storyblok' | 'fallback' | 'loading';
}

export function useClinicContent(clinicId = 'moorbad'): ContentState {
  const [state, setState] = useState<ContentState>({
    content: moorbadContent,
    source: 'loading',
  });

  useEffect(() => {
    let active = true;
    loadClinicContent(clinicId).then((res) => {
      if (active) setState(res);
    });
    return () => {
      active = false;
    };
  }, [clinicId]);

  return state;
}
