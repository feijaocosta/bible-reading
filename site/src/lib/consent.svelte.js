// Cookie consent. Google Analytics is only loaded after "Aceitar" (see analytics.js).
// On *.kingdomapps.net the answer is shared with the other KingdomApps sites: same cookie as
// https://id.kingdomapps.net/analytics.js. Anywhere else it belongs to this app only.
import { browser } from '$app/environment';

const SHARED_DOMAIN = 'kingdomapps.net';
const DAYS = 180;

export const consent = $state({ open: false });

const shared = () => location.hostname === SHARED_DOMAIN || location.hostname.endsWith(`.${SHARED_DOMAIN}`);

export function cookieAttributes(maxAge) {
  return `; path=/; SameSite=Lax; max-age=${maxAge}${shared() ? `; domain=.${SHARED_DOMAIN}` : ''}${location.protocol === 'https:' ? '; Secure' : ''}`;
}

/** 'sim' (accepted), 'nao' (declined) or '' (not answered yet). */
export function choice() {
  if (!browser) return '';
  return document.cookie.match(/(?:^|; )ka_cookies=(sim|nao)/)?.[1] ?? '';
}

export function saveChoice(value) {
  document.cookie = `ka_cookies=${value}${cookieAttributes(DAYS * 86400)}`;
  consent.open = false;
}
