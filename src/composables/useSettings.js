import { ref } from 'vue'

const BIRTH_DATE_KEY = 'chronos_birth_date'
const LIFESPAN_KEY = 'chronos_lifespan'
const DARK_MODE_KEY = 'chronos_dark_mode'
const DEFAULT_LIFESPAN = 80
const VALID_LIFESPANS = [70, 80, 90, 100]

const birthDate = ref(null)
const lifespan = ref(DEFAULT_LIFESPAN)
const isDarkMode = ref(false)

const getTodayIso = () => {
	const today = new Date()
	const year = today.getFullYear()
	const month = String(today.getMonth() + 1).padStart(2, '0')
	const day = String(today.getDate()).padStart(2, '0')

	return `${year}-${month}-${day}`
}

const isValidBirthDate = value => {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false

	const [year, month, day] = value.split('-').map(Number)
	const parsedDate = new Date(year, month - 1, day)

	const isRealDate =
		parsedDate.getFullYear() === year &&
		parsedDate.getMonth() === month - 1 &&
		parsedDate.getDate() === day

	return isRealDate && value <= getTodayIso()
}

const normalizeLifespan = value => {
	const years = Number(value)
	return VALID_LIFESPANS.includes(years) ? years : DEFAULT_LIFESPAN
}

const applyTheme = enabled => {
	document.documentElement.classList.toggle('dark', enabled)
}

const loadSettings = () => {
	const savedBirthDate = localStorage.getItem(BIRTH_DATE_KEY)
	birthDate.value = isValidBirthDate(savedBirthDate) ? savedBirthDate : null

	lifespan.value = normalizeLifespan(localStorage.getItem(LIFESPAN_KEY))
	isDarkMode.value = localStorage.getItem(DARK_MODE_KEY) === 'true'

	applyTheme(isDarkMode.value)
}

const updateBirthDate = value => {
	if (!isValidBirthDate(value)) {
		birthDate.value = null
		localStorage.removeItem(BIRTH_DATE_KEY)
		return false
	}

	birthDate.value = value
	localStorage.setItem(BIRTH_DATE_KEY, value)
	return true
}

const updateLifespan = value => {
	const years = normalizeLifespan(value)

	lifespan.value = years
	localStorage.setItem(LIFESPAN_KEY, String(years))
}

const setDarkMode = value => {
	isDarkMode.value = Boolean(value)
	localStorage.setItem(DARK_MODE_KEY, String(isDarkMode.value))
	applyTheme(isDarkMode.value)
}

const toggleDarkMode = () => {
	setDarkMode(!isDarkMode.value)
}

export function useSettings() {
	return {
		birthDate,
		lifespan,
		isDarkMode,
		todayIso: getTodayIso(),
		loadSettings,
		updateBirthDate,
		updateLifespan,
		toggleDarkMode,
	}
}
