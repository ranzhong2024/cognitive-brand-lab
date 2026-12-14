export const HOME_EXPERIMENT_ID = 'homepage_brand_story_2026q4';
export const HOME_EXPERIMENT_ATTRIBUTE = 'data-home-experiment-variant';
export const HOME_EXPERIMENT_COOKIE = 'brandos_home_exp_v1';
export const HOME_VARIANT_A_QA = '/qa/home-a/';
export const HOME_VARIANT_B_QA = '/qa/home-b/';
export type HomeVariant = 'A' | 'B';

export function readHomeVariant(cookieHeader: string | null): HomeVariant | null {
  for (const cookie of (cookieHeader || '').split(';')) {
    const [name, value] = cookie.trim().split('=');
    if (name === HOME_EXPERIMENT_COOKIE && (value === 'A' || value === 'B')) return value;
  }
  return null;
}

export function chooseHomeVariant(): HomeVariant {
  return crypto.getRandomValues(new Uint8Array(1))[0] < 128 ? 'A' : 'B';
}

