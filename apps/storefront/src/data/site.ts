import { SPORTS, sportHref, sportSlug } from '@sv/types';

/**
 * Single source of contact/site config lives in @sv/config.
 * Re-exported here so existing imports keep working.
 */
export { SITE_CONFIG, WHATSAPP_NUMBER_E164 } from '@sv/config';

export const NAV_SPORTS = SPORTS.map((sport) => ({
  name: sport,
  slug: sportSlug(sport),
  href: sportHref(sport),
}));
