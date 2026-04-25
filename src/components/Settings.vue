<template>
	<div class="fixed bottom-6 right-6 z-50">
		<!-- Settings Button -->
		<button
			@click="isOpen = !isOpen"
			class="w-12 h-12 rounded-full bg-deep-slate-700 hover:bg-deep-slate-600 text-deep-slate-200 flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
			title="Sozlamalar"
		>
			<svg
				class="w-6 h-6"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
				></path>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
				></path>
			</svg>
		</button>

		<!-- Settings Panel -->
		<transition
			enter-active-class="transition-all duration-300"
			enter-from-class="opacity-0 scale-95"
			enter-to-class="opacity-100 scale-100"
			leave-active-class="transition-all duration-200"
			leave-from-class="opacity-100 scale-100"
			leave-to-class="opacity-0 scale-95"
		>
			<div
				v-if="isOpen"
				@click.stop
				class="absolute bottom-16 right-0 z-50 w-80 bg-deep-slate-800 rounded-2xl shadow-2xl p-6 border border-deep-slate-700"
			>
				<!-- Close Button -->
				<button
					@click="isOpen = false"
					class="absolute top-4 right-4 text-deep-slate-400 hover:text-deep-slate-200 transition-colors"
				>
					<svg
						class="w-5 h-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M6 18L18 6M6 6l12 12"
						></path>
					</svg>
				</button>

				<h2 class="text-xl font-light text-deep-slate-100 mb-6">Sozlamalar</h2>

				<!-- Date of Birth -->
				<div class="mb-6">
					<label class="block text-sm text-deep-slate-300 mb-2 font-light"
						>Tug'ilgan sana</label
					>
					<input
						type="date"
						:value="birthDate || ''"
						:max="todayIso"
						@change="event => updateBirthDate(event.target.value)"
						class="w-full px-4 py-2 bg-deep-slate-700 text-deep-slate-100 border border-deep-slate-600 rounded-lg focus:outline-none focus:border-deep-slate-500 transition-colors"
					/>
				</div>

				<!-- Lifespan -->
				<div class="mb-6">
					<label class="block text-sm text-deep-slate-300 mb-3 font-light"
						>Mo'ljaldagi umr</label
					>
					<div class="flex gap-2">
						<button
							v-for="years in [70, 80, 90, 100]"
							:key="years"
							@click="updateLifespan(years)"
							:class="[
								'flex-1 py-2 rounded-lg font-light transition-all duration-300',
								lifespan === years
									? 'bg-deep-slate-500 text-deep-slate-50'
									: 'bg-deep-slate-700 text-deep-slate-300 hover:bg-deep-slate-600',
							]"
						>
							{{ years }}
						</button>
					</div>
				</div>

				<!-- Theme Toggle -->
				<div
					class="flex items-center justify-between pt-4 border-t border-deep-slate-700"
				>
					<span class="text-sm text-deep-slate-300 font-light"
						>Tun rejimi</span
					>
					<button
						type="button"
						@click="toggleDarkMode"
						:class="[
							'relative inline-flex h-8 w-14 items-center rounded-full transition-colors',
							isDarkMode ? 'bg-deep-slate-500' : 'bg-deep-slate-700',
						]"
					>
						<span
							:class="[
								'inline-block h-6 w-6 transform rounded-full bg-deep-slate-900 transition-transform',
								isDarkMode ? 'translate-x-7' : 'translate-x-1',
							]"
						></span>
					</button>
				</div>

				<!-- Footer -->
				<p class="text-xs text-deep-slate-500 mt-6 text-center font-light">
					Umr Soati v1.0.0 - vaqtni his qil
				</p>
			</div>
		</transition>

		<!-- Backdrop -->
		<transition
			enter-active-class="transition-opacity duration-300"
			enter-from-class="opacity-0"
			enter-to-class="opacity-100"
			leave-active-class="transition-opacity duration-200"
			leave-from-class="opacity-100"
			leave-to-class="opacity-0"
		>
			<div
				v-if="isOpen"
				@click="isOpen = false"
				class="fixed inset-0 z-40"
			></div>
		</transition>
	</div>
</template>

<script setup>
import { ref } from 'vue'
import { useSettings } from '../composables/useSettings'

const props = defineProps({
	birthDate: String,
	lifespan: Number,
	isDarkMode: Boolean,
	updateBirthDate: Function,
	updateLifespan: Function,
	toggleDarkMode: Function,
})

const isOpen = ref(false)
const { todayIso } = useSettings()
</script>
