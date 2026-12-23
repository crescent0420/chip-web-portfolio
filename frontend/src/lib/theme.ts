/**
 * Light / dark theme. The visitor's choice is kept in localStorage ('theme'); without a
 * choice the site follows the device setting. index.html runs the same rule before the
 * first paint, so the page never flashes the wrong colours.
 */
export type Theme = 'light' | 'dark'

const KEY = 'theme'
const PAPER: Record<Theme, string> = { light: '#f8f6f1', dark: '#0b1322' }

export function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null // storage blocked (private mode, strict settings)
  }
}

export function deviceTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

/** Paints the page in `theme`; `remember` saves it as the visitor's choice. */
export function applyTheme(theme: Theme, remember = false) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAPER[theme])
  if (remember) {
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      // Not saved; the switch still works for this visit.
    }
  }
}
