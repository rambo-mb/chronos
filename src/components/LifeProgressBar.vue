<template>
	<div
		class="flex flex-col items-center justify-center py-12 px-4 md:px-8 max-w-2xl mx-auto"
	>
		<!-- Progress Bar -->
		<div class="w-full mb-8">
			<div
				:class="[
					'h-2 rounded-full overflow-hidden shadow-lg',
					isDarkMode ? 'bg-deep-slate-800' : 'bg-deep-slate-300',
				]"
			>
				<div
					class="h-full bg-gradient-to-r from-deep-slate-500 via-deep-slate-400 to-deep-slate-300 rounded-full transition-all duration-1000 ease-out"
					:style="{ width: ageData.lifePercentage + '%' }"
				></div>
			</div>
		</div>

		<!-- Grid Visualization (Weeks lived) -->
		<div class="w-full mb-8">
			<p class="text-xs md:text-sm text-deep-slate-500 mb-4 font-light">
				Umr haftalarda: {{ Math.floor(ageData.totalDaysLived / 7) }} /
				{{ Math.floor((lifespan * 365.25) / 7) }} hafta
			</p>

			<div class="grid gap-1 grid-cols-13 md:grid-cols-26">
				<div
					v-for="(week, index) in weeksInLifespan"
					:key="index"
					class="w-2 h-2 md:w-3 md:h-3 rounded-sm transition-colors duration-300"
					:class="
						index < weeksLived
							? 'bg-deep-slate-400'
							: isDarkMode
								? 'bg-deep-slate-800'
								: 'bg-deep-slate-300'
					"
				></div>
			</div>
		</div>

		<!-- Motivational Message -->
		<div class="text-center py-8 px-4">
			<p
				:class="[
					'text-lg md:text-xl font-light italic tracking-wide',
					isDarkMode ? 'text-deep-slate-300' : 'text-deep-slate-700',
				]"
			>
				"{{ motivationalMessage }}"
			</p>
		</div>
	</div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
	ageData: {
		type: Object,
		required: true,
	},
	lifespan: {
		type: Number,
		default: 80,
	},
	isDarkMode: {
		type: Boolean,
		default: false,
	},
})

const weeksInLifespan = computed(() => {
	return Math.floor((props.lifespan * 365.25) / 7)
})

const weeksLived = computed(() => {
	return Math.floor(props.ageData.totalDaysLived / 7)
})

const motivationalMessage = computed(() => {
	const messages = [
		'Bugun ham hayotingning noyob nusxasi. Uni arzon sarflama.',
		'Vaqt jim yuradi, lekin hammasini yozib boradi.',
		"Kecha yopildi. Bugun esa hali qo'lingda.",
		'Har tanloving vaqt bilan yozilgan imzo.',
		'Umr uzun tuyuladi, kunlar esa juda chaqqon.',
		'Soat shoshirmayapti. Faqat eslatyapti.',
		'Hozir borliging - eng katta imkoniyat.',
		"Bir kun emas, bugun. Kichik bo'lsa ham boshlagin.",
	]

	// Pick a steady daily message without storing extra state.
	const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
	return messages[day % messages.length]
})
</script>

<style scoped>
@supports (grid-template-columns: repeat(auto-fit, minmax(1rem, 1fr))) {
	.grid-cols-13 {
		grid-template-columns: repeat(13, minmax(0, 1fr));
	}

	.grid-cols-26 {
		grid-template-columns: repeat(26, minmax(0, 1fr));
	}
}

@media (max-width: 768px) {
	.grid-cols-13 {
		grid-template-columns: repeat(13, minmax(0, 1fr));
	}
}

@media (min-width: 769px) {
	.grid-cols-13 {
		grid-template-columns: repeat(26, minmax(0, 1fr));
	}
}
</style>
