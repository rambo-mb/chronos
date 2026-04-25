<template>
	<transition
		enter-active-class="transition-all duration-300"
		enter-from-class="opacity-0"
		enter-to-class="opacity-100"
		leave-active-class="transition-all duration-200"
		leave-from-class="opacity-100"
		leave-to-class="opacity-0"
	>
		<div
			v-if="isVisible"
			class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm"
		>
			<div
				class="bg-deep-slate-800 rounded-2xl shadow-2xl p-8 max-w-md border border-deep-slate-700 animate-fade-in"
			>
				<!-- Header -->
				<h1 class="text-3xl font-light text-deep-slate-50 mb-2">
					Umr Soati
				</h1>
				<p class="text-deep-slate-400 font-light mb-8">
					Vaqting qayerga ketayotganini ko'rsatadigan sokin panel
				</p>

				<!-- Description -->
				<p class="text-deep-slate-300 font-light leading-relaxed mb-8">
					Bu yerda yoshing shunchaki raqam emas. U har soniyada harakatlanib,
					bugunni bekorga o'tkazmaslikni eslatib turadi.
				</p>

				<!-- Input -->
				<div class="mb-8">
					<label class="block text-sm text-deep-slate-300 mb-3 font-light"
						>Qaysi kundan boshlab yo'ldasan?</label
					>
					<input
						v-model="localDate"
						type="date"
						:max="todayIso"
						class="w-full px-4 py-3 bg-deep-slate-700 text-deep-slate-100 border border-deep-slate-600 rounded-lg focus:outline-none focus:border-deep-slate-500 transition-colors font-light"
					/>
				</div>

				<!-- Lifespan Selector -->
				<div class="mb-8">
					<label class="block text-sm text-deep-slate-300 mb-3 font-light"
						>Umr ufqini tanla</label
					>
					<div class="flex gap-2">
						<button
							v-for="years in [70, 80, 90, 100]"
							:key="years"
							@click="localLifespan = years"
							:class="[
								'flex-1 py-2 rounded-lg font-light transition-all duration-300',
								localLifespan === years
									? 'bg-deep-slate-500 text-deep-slate-50'
									: 'bg-deep-slate-700 text-deep-slate-300 hover:bg-deep-slate-600',
							]"
						>
							{{ years }}
						</button>
					</div>
				</div>

				<!-- Submit Button -->
				<button
					@click="handleSubmit"
					:disabled="!canSubmit"
					class="w-full py-3 bg-deep-slate-500 hover:bg-deep-slate-400 disabled:bg-deep-slate-700 disabled:opacity-50 text-deep-slate-50 font-light rounded-lg transition-colors duration-300"
				>
					Boshladik
				</button>

				<p class="text-xs text-deep-slate-500 mt-6 text-center font-light">
					Xohlasang keyin ham hammasini sozlamalardan o'zgartirasan
				</p>
			</div>
		</div>
	</transition>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useSettings } from '../composables/useSettings'

const props = defineProps({
	birthDate: String,
	lifespan: Number,
	onSubmit: Function,
})

const { todayIso } = useSettings()
const localDate = ref(props.birthDate || '')
const localLifespan = ref(props.lifespan || 80)
const isVisible = ref(!props.birthDate)
const canSubmit = computed(() => localDate.value && localDate.value <= todayIso)

const handleSubmit = () => {
	if (canSubmit.value) {
		const didSubmit = props.onSubmit(localDate.value, localLifespan.value)
		isVisible.value = didSubmit === false
	}
}

watch(
	() => props.birthDate,
	newVal => {
		localDate.value = newVal || ''

		if (newVal) {
			isVisible.value = false
		} else {
			isVisible.value = true
		}
	},
)
</script>

<style scoped>
@keyframes fadeIn {
	from {
		opacity: 0;
		transform: scale(0.95);
	}
	to {
		opacity: 1;
		transform: scale(1);
	}
}

.animate-fade-in {
	animation: fadeIn 0.3s ease-out;
}
</style>
