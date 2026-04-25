import { useSettings } from './useSettings'

export function useTheme() {
	const { isDarkMode, toggleDarkMode } = useSettings()

	return {
		isDark: isDarkMode,
		toggleTheme: toggleDarkMode,
	}
}
