import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'arena.theme'

type ThemeContextValue = {
  theme: ThemeMode
  setTheme: (mode: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light'
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === 'light' || raw === 'dark') return raw
  } catch {
    /* ignore */
  }
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark'
  return 'light'
}

function applyThemeClass(mode: ThemeMode) {
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  root.style.colorScheme = mode
  root.dataset.theme = mode
}

function runFallbackDiagonal(mode: ThemeMode, apply: () => void) {
  const root = document.documentElement
  root.style.setProperty(
    '--arena-theme-fallback-bg',
    mode === 'dark' ? '#0b1220' : '#f6f8fc',
  )
  root.classList.add('theme-fallback-animating')
  // Apply mid-wipe so the new theme is under the diagonal mask
  window.setTimeout(() => {
    apply()
  }, 180)
  window.setTimeout(() => {
    root.classList.remove('theme-fallback-animating')
  }, 650)
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      if (document.documentElement.classList.contains('dark')) return 'dark'
      if (document.documentElement.classList.contains('light')) return 'light'
    }
    return readStoredTheme()
  })

  useEffect(() => {
    applyThemeClass(theme)
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      if (mode === theme) return

      const apply = () => {
        setThemeState(mode)
        applyThemeClass(mode)
        try {
          window.localStorage.setItem(STORAGE_KEY, mode)
        } catch {
          /* ignore */
        }
      }

      const root = document.documentElement
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> }
      }

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) {
        apply()
        return
      }

      if (typeof doc.startViewTransition === 'function') {
        root.dataset.themeTransition = mode
        root.dataset.themeTransitionFrom = theme
        const transition = doc.startViewTransition(() => {
          apply()
        })
        transition.finished.finally(() => {
          delete root.dataset.themeTransition
          delete root.dataset.themeTransitionFrom
        })
        return
      }

      runFallbackDiagonal(mode, apply)
    },
    [theme],
  )

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [setTheme, theme])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return ctx
}
