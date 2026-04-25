<template>
	<div
		:class="[
			'min-h-screen',
			isDarkMode
				? 'bg-gradient-to-br from-deep-slate-950 via-deep-slate-900 to-deep-slate-800'
				: 'bg-gradient-to-br from-deep-slate-100 via-deep-slate-50 to-white',
		]"
	>
		<!-- Animated Background Elements -->
		<div class="fixed inset-0 overflow-hidden pointer-events-none">
			<div
				:class="[
					'absolute top-0 left-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow',
					isDarkMode ? 'bg-deep-slate-800' : 'bg-deep-slate-300',
				]"
			></div>
			<div
				:class="[
					'absolute bottom-0 right-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow',
					isDarkMode ? 'bg-deep-slate-700' : 'bg-deep-slate-200',
				]"
				style="animation-delay: 2s"
			></div>
		</div>

		<!-- Main Content -->
		<div
			class="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8"
		>
			<!-- Header -->
			<div class="absolute top-8 left-8">
				<h1
					:class="[
						'text-2xl md:text-3xl font-light tracking-wide',
						isDarkMode ? 'text-deep-slate-100' : 'text-deep-slate-900',
					]"
				>
					Umr Soati
				</h1>
			</div>

			<!-- Main Display -->
			<div
				class="flex-1 flex flex-col items-center justify-center max-w-4xl w-full"
			>
				<!-- Age Counter -->
				<AgeCounter
					v-if="ageData"
					:age-data="ageData"
					:is-dark-mode="isDarkMode"
				/>

				<!-- Life Progress Bar -->
				<LifeProgressBar
					v-if="ageData"
					:age-data="ageData"
					:lifespan="lifespan"
					:is-dark-mode="isDarkMode"
				/>
			</div>

			<!-- Settings Button and Panel -->
			<Settings
				:birth-date="birthDate"
				:lifespan="lifespan"
				:is-dark-mode="isDarkMode"
				:update-birth-date="updateBirthDate"
				:update-lifespan="updateLifespan"
				:toggle-dark-mode="toggleDarkMode"
			/>
		</div>

		<!-- Onboarding Modal -->
		<OnboardingModal
			:birth-date="birthDate"
			:lifespan="lifespan"
			:on-submit="handleOnboarding"
		/>
	</div>
</template>

<script setup>
import AgeCounter from './components/AgeCounter.vue'
import LifeProgressBar from './components/LifeProgressBar.vue'
import OnboardingModal from './components/OnboardingModal.vue'
import Settings from './components/Settings.vue'
import { useAge } from './composables/useAge'
import { useSettings } from './composables/useSettings'

const {
	birthDate,
	lifespan,
	isDarkMode,
	loadSettings,
	updateBirthDate,
	updateLifespan,
	toggleDarkMode,
} = useSettings()

loadSettings()

const { ageData } = useAge(birthDate, lifespan)

const handleOnboarding = (date, lifespanYears) => {
	const didUpdateBirthDate = updateBirthDate(date)

	if (didUpdateBirthDate) {
		updateLifespan(lifespanYears)
	}

	return didUpdateBirthDate
}
</script>

<style>
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';

html {
	scroll-behavior: smooth;
}

body {
	@apply bg-deep-slate-950;
	font-feature-settings: 'kern' 1;
	text-rendering: optimizeLegibility;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
}

* {
	@apply transition-colors duration-300;
}

@keyframes pulse-slow {
	0%,
	100% {
		@apply opacity-20;
	}
	50% {
		@apply opacity-30;
	}
}
</style>
