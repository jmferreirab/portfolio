/**
 * Color theme management
 * Handles:
 * - System preference detection
 * - User preference storage
 * - DOM theme selection
 * - Three-theme cycling
 */

const STORAGE_KEY = 'portfolio-theme-preference';

export type ThemeMode = 'light' | 'blue-dark' | 'carbon-dark';
const THEMES: ThemeMode[] = ['light', 'blue-dark', 'carbon-dark'];

interface ThemePreference {
  mode: ThemeMode;
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'blue-dark' || value === 'carbon-dark';
}

export function getEffectiveTheme(): ThemeMode {
  const preference = getSavedPreference();

  if (preference) {
    return preference.mode;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'blue-dark'
    : 'light';
}

/**
 * Apply theme to the document
 */
function applyTheme(theme: ThemeMode) {
  const html = document.documentElement;
  html.dataset.theme = theme;
  html.style.colorScheme = theme === 'light' ? 'light' : 'dark';
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    'content',
    theme === 'light' ? '#fffefa' : theme === 'blue-dark' ? '#030712' : '#17191c'
  );
}

/**
 * Get user preference from localStorage
 */
export function getSavedPreference(): ThemePreference | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.mode === 'dark') {
        return { mode: 'blue-dark' };
      }
      if (isThemeMode(parsed.mode)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to read theme preference from storage:', e);
  }
  return null;
}

/**
 * Save user preference to localStorage
 */
export function savePreference(preference: ThemePreference) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preference));
  } catch (e) {
    console.warn('Failed to save theme preference to storage:', e);
  }
}

/**
 * Cycle through the three color themes
 */
function toggleTheme() {
  const currentPref = getEffectiveTheme();
  const currentIndex = THEMES.indexOf(currentPref);
  const nextMode = THEMES[(currentIndex + 1) % THEMES.length];

  savePreference({ mode: nextMode });
  applyTheme(nextMode);
  updateThemeButton(nextMode);

  // Dispatch custom event for other components to react to
  window.dispatchEvent(
    new CustomEvent('theme-changed', {
      detail: { mode: nextMode },
    })
  );
}

/**
 * Update the theme button appearance and text
 */
function updateThemeButton(mode: ThemeMode) {
  const button = document.getElementById('theme-toggle-btn');
  if (!button) return;

  const buttonLabels = {
    en: {
      light: 'Light',
      'blue-dark': 'Blue dark',
      'carbon-dark': 'Carbon dark',
      to: 'Switch color theme to',
    },
    es: {
      light: 'claro',
      'blue-dark': 'oscuro azul',
      'carbon-dark': 'oscuro carbón',
      to: 'Cambiar tema de color a',
    },
  } as const;
  const language = document.documentElement.lang.startsWith('es') ? 'es' : 'en';
  const currentIndex = THEMES.indexOf(mode);
  const nextMode = THEMES[(currentIndex + 1) % THEMES.length];
  const newLabel = `${buttonLabels[language].to} ${buttonLabels[language][nextMode]}`;

  button.setAttribute('aria-label', newLabel);
  button.title = newLabel;
}

/**
 * Initialize color theme
 */
export function initDarkMode() {
  const effectiveTheme = getEffectiveTheme();

  updateThemeButton(effectiveTheme);

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const handleMediaChange = (e: MediaQueryListEvent) => {
    // If the user has explicitly selected light/dark,
    // system changes should have no effect.
    if (!getSavedPreference()) {
      const theme = e.matches ? 'blue-dark' : 'light';

      applyTheme(theme);
      updateThemeButton(theme);
    }
  };

  mediaQuery.addEventListener('change', handleMediaChange);

  document
    .getElementById('theme-toggle-btn')
    ?.addEventListener('click', toggleTheme);
}
