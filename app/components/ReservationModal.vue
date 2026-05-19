<script setup lang="ts">
	import { Space } from "~/types/dataTypes";
	import {
		Info,
		X,
		Clock,
		CreditCard,
		CheckCircle2,
		ChevronRight,
	} from "lucide-vue-next";

	const props = defineProps({
		space: Object as () => Space,
		duration: Number,
		totalCost: Number,
		isValid: Boolean,
	});
  
  defineEmits(["update:duration", "confirm", "close"]);
</script>

<template>
	<Teleport to="body">
		<Transition
			enter-active-class="transition duration-300 ease-out"
			enter-from-class="opacity-0 scale-95"
			enter-to-class="opacity-100 scale-100"
			leave-active-class="transition duration-200 ease-in"
			leave-from-class="opacity-100 scale-100"
			leave-to-class="opacity-0 scale-95"
		>
			<div
				v-if="space"
				class="fixed inset-0 z-10 flex items-center justify-center p-4"
			>
				<div
					class="absolute inset-0 bg-black/80 backdrop-blur-md"
					@click="$emit('close')"
				></div>

				<div
					class="relative bg-white w-[600px] h-[650px] rounded-[3rem] shadow-2xl"
				>
					<!-- Banner -->
					<div class="relative h-48 bg-gray-900">
						<NuxtImg
							:src="space.url"
							class="w-full h-full object-cover opacity-60"
							alt="Space backdrop"
							referrerpolicy="no-referrer"
						/>
						<button
							@click="$emit('close')"
							class="absolute top-8 right-8 p-3 bg-black/20 hover:bg-black/40 text-white rounded-2xl transition-all active:scale-90"
						>
							<X class="h-5 w-5" />
						</button>
						<div class="absolute bottom-8 left-10 right-10">
							<h2
								class="text-3xl font-black text-white leading-tight tracking-tight"
							>
								{{ space.name }}
							</h2>
							<div class="flex items-center gap-3 mt-2">
								<span
									class="text-emerald-400 text-xs font-black uppercase tracking-widest"
									>{{ space.city }}</span
								>
								<span class="w-1 h-1 bg-white/20 rounded-full"></span>
								<span
									class="text-gray-300 text-xs font-black uppercase tracking-widest"
									>{{ space.capacity }} PLACES</span
								>
							</div>
						</div>
					</div>

					<div class="p-10 space-y-10">
						<!-- Counter -->
						<div class="space-y-4">
							<div class="flex justify-between items-center">
								<label
									class="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest"
								>
									<Clock class="h-4 w-4 text-orange-500" />
									Durée souhaitée
								</label>
								<span class="text-xs font-black text-gray-900">
									{{ (space.pricePerHour || 0).toLocaleString("fr-FR") }} FCFA /
									h
								</span>
							</div>
							<div
								class="flex items-center gap-4 bg-gray-50 p-2 rounded-3xl border border-gray-100"
							>
								<button
									@click="$emit('update:duration', Math.max(1, duration ? duration - 1 : 1))"
									class="w-10 h-10 flex items-center justify-center bg-white rounded-2xl shadow-sm hover:bg-gray-100 transition-all font-black text-base"
								>
									-
								</button>
								<input
									type="number"
									min="1"
									:value="duration"
									@input="
										$emit(
											'update:duration',
											parseInt(($event.target as HTMLInputElement).value) || 1,
										)
									"
									class="flex-1 text-center bg-transparent border-none focus:ring-0 text-2xl font-black text-gray-900"
								/>
								<button
									@click="$emit('update:duration', duration ? duration + 1 : 1)"
									class="w-10 h-10 flex items-center justify-center bg-white rounded-2xl shadow-sm hover:bg-gray-100 transition-all font-black text-base"
								>
									+
								</button>
							</div>
							<p class="text-[10px] text-gray-400 font-bold italic text-center">
								La facturation commence au début de l'heure entamée.
							</p>
						</div>

						<!-- Total Card -->
						<div
							class="bg-gray-900 rounded-3xl p-4 text-white overflow-hidden relative"
						>
							<div class="absolute -right-6 -top-6 opacity-10">
								<CreditCard class="h-32 w-32" />
							</div>
							<div class="flex justify-between items-center relative z-10">
								<div>
									<p
										class="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1"
									>
										Montant total à régler
									</p>
									<h3
										class="text-4xl font-black text-emerald-400 tracking-tighter"
									>
										{{ (totalCost || 0).toLocaleString("fr-FR") }}
										<span class="text-base font-bold opacity-50 ml-1">FCFA</span>
									</h3>
								</div>
								<div
									class="p-2 bg-white/5 rounded-3xl backdrop-blur-sm border border-white/5"
								>
									<CheckCircle2 class="h-8 w-8 text-emerald-400" />
								</div>
							</div>
						</div>

						<div
							v-if="!space.available"
							class="flex items-center gap-3 p-5 bg-red-50 text-red-700 rounded-3xl border border-red-100 italic"
						>
							<Info class="h-5 w-5 shrink-0" />
							<span class="text-xs font-black uppercase tracking-wider"
								>Salle Indisponible pour le moment.</span
							>
						</div>

						<button
							@click="$emit('confirm')"
							:disabled="!isValid"
							class="w-full group py-5 px-8 rounded-4xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
							:class="
								isValid
									? 'bg-orange-500 text-white hover:bg-orange-600 shadow-2xl shadow-orange-500/20'
									: 'bg-gray-100 text-gray-300 cursor-not-allowed'
							"
						>
							Finaliser la réservation
							<ChevronRight
								v-if="isValid"
								class="h-6 w-6 transition-transform group-hover:translate-x-1"
							/>
						</button>
					</div>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>
