export const VIEW_PREF_VERSION = 'v2-editorial';

export const appConfig = {
  // Default landing view is the Modern Editorial Grid.
  // Visitors can still opt into the lightweight CSS/SVG Galaxy View.
  useGalaxyLanding: false,
  // API base URL loaded from environment variables.
  // Relative '' in production hits the same origin (/api/...).
  apiBaseUrl:
    import.meta.env.VITE_API_BASE_URL !== undefined
      ? import.meta.env.VITE_API_BASE_URL
      : import.meta.env.PROD
        ? ''
        : 'http://localhost:5000',
};

export function safeGetStorage(key, fallback = null) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

export function safeSetStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Safely migrate obsolete v1 landingViewMode preferences (where Galaxy WebGL was forced)
 * while preserving explicit user choices made after migration.
 */
export function getInitialLandingViewMode() {
  const version = safeGetStorage('landingViewModeVersion', null);
  const saved = safeGetStorage('landingViewMode', null);

  if (version === VIEW_PREF_VERSION && (saved === 'grid' || saved === 'galaxy')) {
    return saved;
  }

  // Migrate old/unknown values to the new default Modern Editorial Grid
  safeSetStorage('landingViewMode', appConfig.useGalaxyLanding ? 'galaxy' : 'grid');
  safeSetStorage('landingViewModeVersion', VIEW_PREF_VERSION);
  return appConfig.useGalaxyLanding ? 'galaxy' : 'grid';
}

export function saveLandingViewMode(mode) {
  if (mode !== 'grid' && mode !== 'galaxy') return;
  safeSetStorage('landingViewMode', mode);
  safeSetStorage('landingViewModeVersion', VIEW_PREF_VERSION);
}
