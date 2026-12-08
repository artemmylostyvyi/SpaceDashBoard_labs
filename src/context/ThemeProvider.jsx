import { useCallback, useMemo, useState } from 'react'
import { ThemeContext } from './ThemeContext'

export default function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)

  const toggleTheme = useCallback(() => {
    setIsDark((current) => !current)
  }, [])

  const value = useMemo(
    () => ({ isDark, toggleTheme }),
    [isDark, toggleTheme],
  )

  return (
    <ThemeContext.Provider value={value}>
      <div className={isDark ? 'dark' : ''}>{children}</div>
    </ThemeContext.Provider>
  )
}
