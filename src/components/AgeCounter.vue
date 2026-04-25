<template>
	<div class="flex flex-col items-center justify-center py-8 animate-fade-in">
		<div class="text-center mb-8">
			<div
				:class="[
					'flex items-end justify-center gap-4 mb-4 font-light',
					isDarkMode ? 'text-deep-slate-50' : 'text-deep-slate-950',
				]"
			>
				<span class="text-7xl md:text-8xl leading-none tracking-normal">{{
					ageData.years
				}}</span>
				<span
					:class="[
						'flex items-baseline gap-1 pb-2 md:pb-3 tracking-normal',
						isDarkMode ? 'text-deep-slate-400' : 'text-deep-slate-500',
					]"
				>
					<span class="text-4xl md:text-5xl leading-none">{{
						ageData.months
					}}</span>
					<span class="text-base md:text-lg leading-none">oy</span>
				</span>
			</div>
			<div
				:class="[
					'text-2xl md:text-3xl font-light',
					isDarkMode ? 'text-deep-slate-300' : 'text-deep-slate-700',
				]"
			>
				{{ ageData.days
				}}<span class="text-lg ml-1 text-deep-slate-500">kun</span>
				<span class="mx-3 text-deep-slate-600">|</span>
				<span class="text-deep-slate-400"
					>{{ Math.floor(ageData.seconds)
					}}<span class="text-lg ml-1 text-deep-slate-600"
						>soniya</span
					></span
				>
			</div>
		</div>

		<div class="text-center mb-6">
			<div
				:class="[
					'text-5xl md:text-6xl font-light mb-2',
					isDarkMode ? 'text-deep-slate-100' : 'text-deep-slate-900',
				]"
			>
				{{ ageData.lifePercentage }}%
			</div>
			<p
				class="text-lg md:text-xl text-deep-slate-400 font-light tracking-wide"
			>
				umr yo'ling bosib o'tildi
			</p>
		</div>

		<div class="text-center text-sm md:text-base text-deep-slate-500 space-y-1">
			<p class="font-light">Taxminiy qolgan vaqt</p>
			<p
				:class="[
					'text-2xl md:text-3xl font-light',
					isDarkMode ? 'text-deep-slate-300' : 'text-deep-slate-700',
				]"
			>
				{{ ageData.yearsRemaining
				}}<span class="text-lg ml-1 text-deep-slate-500">yil</span>
			</p>
		</div>
	</div>
</template>

<script setup>
defineProps({
	ageData: {
		type: Object,
		required: true,
	},
	isDarkMode: {
		type: Boolean,
		default: false,
	},
})
</script>

<style scoped>
@keyframes fadeIn {
	from {
		opacity: 0;
		transform: translateY(10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.animate-fade-in {
	animation: fadeIn 0.8s ease-out;
}
</style>
