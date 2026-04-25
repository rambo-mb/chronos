import { computed, onMounted, onUnmounted, ref } from 'vue'

const parseIsoDate = value => {
	const [year, month, day] = value.split('-').map(Number)
	return new Date(year, month - 1, day)
}

export function useAge(dateOfBirth, lifespan) {
	const now = ref(new Date())
	let interval = null

	onMounted(() => {
		interval = setInterval(() => {
			now.value = new Date()
		}, 1000)
	})

	onUnmounted(() => {
		if (interval) clearInterval(interval)
	})

	const ageData = computed(() => {
		if (!dateOfBirth.value) {
			return null
		}

		const dob = parseIsoDate(dateOfBirth.value)
		const current = now.value

		if (Number.isNaN(dob.getTime()) || dob > current) {
			return null
		}

		// Calculate years, months, days
		let years = current.getFullYear() - dob.getFullYear()
		let months = current.getMonth() - dob.getMonth()
		let days = current.getDate() - dob.getDate()

		if (days < 0) {
			months--
			const prevMonth = new Date(current.getFullYear(), current.getMonth(), 0)
			days += prevMonth.getDate()
		}

		if (months < 0) {
			years--
			months += 12
		}

		// Calculate total days lived
		const totalDaysLived = Math.floor((current - dob) / (1000 * 60 * 60 * 24))

		// Calculate life percentage
		const totalDaysInLifespan = lifespan.value * 365.25
		const lifePercentage = Math.min(
			(totalDaysLived / totalDaysInLifespan) * 100,
			100,
		)

		// Calculate time remaining
		const daysRemaining = Math.max(0, totalDaysInLifespan - totalDaysLived)
		const yearsRemaining = Math.max(0, daysRemaining / 365.25)

		// Calculate seconds within current minute
		const seconds = current.getSeconds()
		const milliseconds = current.getMilliseconds()
		const fractionalSeconds = seconds + milliseconds / 1000

		return {
			years,
			months,
			days,
			seconds: fractionalSeconds,
			totalDaysLived,
			lifePercentage: Math.round(lifePercentage * 100) / 100,
			yearsRemaining: Math.round(yearsRemaining * 10) / 10,
			daysRemaining: Math.round(daysRemaining),
			isValid: true,
		}
	})

	return {
		ageData,
		now,
	}
}
