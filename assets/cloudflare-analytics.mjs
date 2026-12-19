const origin = 'https://nazesoccer.github.io';
const pages = new Set(['/', '/index.html', '/dojo.html', '/people.html']);
const preference = 'nazesoccer.analytics.v1';
const tagUrl = 'https://static.cloudflareinsights.com/beacon.min.js';
const token = '1e19c2b7ee7c43feb0a339cb74d386ac';

const publicUtmKeys = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id']);
function safeQuery(search) {
  if (!search) return true;
  const seen = new Set();
  for (const [key, value] of new URLSearchParams(search)) {
    if (!publicUtmKeys.has(key) || seen.has(key) || !/^[A-Za-z0-9._-]{1,64}$/.test(value)) return false;
    seen.add(key);
  }
  return seen.size > 0;
}

export function connectCloudflare(w = window, d = document) {
  const safeLocation = ({origin: here, pathname, search, hash}) => here === origin && pages.has(pathname)
    && safeQuery(search) && (!hash || ((pathname === '/' || pathname === '/index.html') && hash === '#map'));
  const safePage = () => {
    if (!safeLocation(w.location)) return false;
    // A page can sanitize its address after entry. Inspect the original navigation
    // as well, so a removed query still can't migrate into the RUM payload.
    try {
      const entry = w.performance?.getEntriesByType('navigation')[0];
      if (!entry || !safeLocation(new URL(entry.name))) return false;
    } catch { return false; }
    const {globalPrivacyControl, doNotTrack, msDoNotTrack} = w.navigator;
    if (globalPrivacyControl === true || [doNotTrack, msDoNotTrack, w.doNotTrack].some(v => v === '1' || v === 'yes')) return false;
    // The official beacon reads the browser's referrer. Don't send full external URLs
    // or same-origin URLs outside this public allowlist.
    try {
      if (d.referrer) {
        const cameFrom = new URL(d.referrer);
        if (cameFrom.username || cameFrom.password || cameFrom.hash
          || !['https:', 'http:'].includes(cameFrom.protocol)
          || (cameFrom.origin === origin ? !safeLocation(cameFrom) : (cameFrom.pathname !== '/' || cameFrom.search))) return false;
      }
      return w.localStorage.getItem(preference) !== 'deny';
    } catch { return false; }
  };
  if (!safePage()) return false;

  let script;
  let stopped = false;
  const start = () => {
    if (stopped || !safePage() || d.querySelector('script[data-cf-beacon]')) return;
    script = d.createElement('script');
    script.type = 'module';
    script.referrerPolicy = 'no-referrer';
    script.dataset.cfBeacon = JSON.stringify({token, spa: false});
    script.src = tagUrl;
    d.body.append(script);
  };
  const stop = () => {
    stopped = true;
    if (!script) return;
    script.remove();
    script = null;
    // Removing an executed module does not undo its observers. Start a clean
    // document with the stored denial; previously sent traffic isn't retractable.
    try { if (w.localStorage.getItem(preference) === 'deny') w.location.reload(); } catch {}
  };
  d.addEventListener('click', event => {
    if (event.target?.closest('[data-ga4-reject]')) {
      stopped = true;
      // Google settings handles the preference on the clicked button.
      // Run in a new task so the settings click handler has finished.
      w.setTimeout(stop, 0);
    }
  }, true);
  w.addEventListener('storage', event => {
    if (event.key === preference && event.newValue === 'deny') stop();
  });
  w.addEventListener('pageshow', event => {
    if (event.persisted && !safePage()) stop();
  });
  if (d.readyState === 'complete') start();
  else w.addEventListener('load', start, {once: true});
  return true;
}

if (typeof window !== 'undefined') connectCloudflare();
