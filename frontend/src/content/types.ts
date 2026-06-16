// Content model for the onboarding experience.
// Mirrors a Storyblok story structure so the same shapes work whether content
// comes from the live CMS or the static fallback.

export interface LinkItem {
  label: string;
  url: string;
}

export interface InfoBlock {
  /** maps to a nestable Storyblok blok, e.g. "Callout" / "ContentSlide" */
  component: 'callout' | 'text' | 'steps' | 'contacts' | 'map';
  title?: string;
  text?: string;
  items?: string[];
  contacts?: { label: string; value: string; href?: string }[];
  mapQuery?: string;
}

export interface ArrivalContent {
  address: string;
  mapQuery: string;
  intro: string;
  directions: { mode: string; icon: string; text: string }[];
  parking: {
    intro: string;
    pricePerDay: string;
    priceWeek: string;
    note: string;
    bookingComingSoon: boolean;
  };
  beforeRehab: { title: string; text: string }[];
  packingList: string[];
}

export interface WikiEntry {
  id: string;
  icon: string;
  question: string; // Where / Whom / What
  answer: string;
  tags: string[];
}

export interface MealItem {
  name: string;
  tags: string[]; // e.g. vegetarisch, leicht
}

export interface MealPlanDay {
  day: string;
  breakfast: MealItem[];
  lunch: MealItem[];
  dinner: MealItem[];
}

export interface ActivityItem {
  id: string;
  title: string;
  category: string; // Bewegung, Unterhaltung, Entspannung
  icon: string;
  time: string;
  location: string;
  description: string;
}

export interface SurveyQuestion {
  id: string;
  type: 'scale' | 'single' | 'multi' | 'text';
  question: string;
  options?: string[];
  helper?: string;
}

export interface ClinicContent {
  clinicId: string;
  clinicName: string;
  clinicShortName: string;
  tagline: string;
  heroImage: string;
  servicePhone: string;
  serviceHours: string;
  website: string;
  playStoreUrl: string;
  arrival: ArrivalContent;
  wiki: WikiEntry[];
  mealPlan: MealPlanDay[];
  activities: ActivityItem[];
  survey: SurveyQuestion[];
}
