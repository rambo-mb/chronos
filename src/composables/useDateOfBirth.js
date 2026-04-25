import { useSettings } from './useSettings'

export function useDateOfBirth() {
	const { birthDate, lifespan, updateBirthDate, updateLifespan } = useSettings()

	return {
		dateOfBirth: birthDate,
		lifespan,
		setDateOfBirth: updateBirthDate,
		setLifespan: updateLifespan,
	}
}
