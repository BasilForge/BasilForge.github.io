import { mgs1 } from './mgs1';
import type { Translation } from './types';

export type { Platform, Translation } from './types';
export { platformLabels } from './types';

/** Every translation, in the order of the registry; the wing sorts them itself. */
export const translations: Translation[] = [mgs1];

export function getTranslation(slug: string): Translation | undefined {
  return translations.find((t) => t.slug === slug);
}
