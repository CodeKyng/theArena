import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../app/theme'

export default function ThemeToggle({
  className = '',
  size = 17,
}: {
  className?: string
  size?: number
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={`icon-button theme-toggle ${className}`.trim()}
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      data-theme-toggle
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {isDark ? <Sun size={size} strokeWidth={1.9} /> : <Moon size={size} strokeWidth={1.9} />}
      </span>
    </button>
  )
}
