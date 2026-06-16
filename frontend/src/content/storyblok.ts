import { storyblokInit, apiPlugin } from '@storyblok/js';
import type { ClinicContent } from './types';
import { moorbadContent } from './mockContent';

// Public Storyblok delivery token (read-only, safe for client use).
// Configure via frontend/.env — see .env.example.
const STORYBLOK_TOKEN = import.meta.env.VITE_STORYBLOK_TOKEN ?? '';
const STORYBLOK_VERSION: 'published' | 'draft' =
  import.meta.env.VITE_STORYBLOK_VERSION === 'draft' ? 'draft' : 'published';

const { storyblokApi } = storyblokInit({
  accessToken: STORYBLOK_TOKEN,
  use: [apiPlugin],
});

/**
 * Attempts to load the onboarding story for a clinic from Storyblok.
 * The expected story slug is `<clinicId>/onboarding`. If the story does not
 * exist yet (the hackathon space is not seeded), or the request fails, we fall
 * back to the bundled static content so the demo never breaks.
 */
export async function loadClinicContent(
  clinicId: string,
): Promise<{ content: ClinicContent; source: 'storyblok' | 'fallback' }> {
  const fallback = { content: moorbadContent, source: 'fallback' as const };

  if (!STORYBLOK_TOKEN || !storyblokApi) return fallback;

  try {
    const res = await storyblokApi.get(`cdn/stories/${clinicId}/onboarding`, {
      version: STORYBLOK_VERSION,
    });
    const story = res?.data?.story;
    if (!story?.content) return fallback;

    // The hackathon space is not modelled with the full onboarding schema yet.
    // When it is, map story.content here. Until then, merge any provided
    // top-level fields over the static base so editors can already override
    // hero text, phone, etc. from the CMS.
    const merged: ClinicContent = {
      ...moorbadContent,
      ...sanitizeStoryFields(story.content),
    };
    return { content: merged, source: 'storyblok' };
  } catch {
    return fallback;
  }
}

function sanitizeStoryFields(content: Record<string, unknown>): Partial<ClinicContent> {
  const out: Partial<ClinicContent> = {};
  if (typeof content.clinicName === 'string') out.clinicName = content.clinicName;
  if (typeof content.tagline === 'string') out.tagline = content.tagline;
  if (typeof content.servicePhone === 'string') out.servicePhone = content.servicePhone;
  if (typeof content.heroImage === 'string') out.heroImage = content.heroImage;
  return out;
}
