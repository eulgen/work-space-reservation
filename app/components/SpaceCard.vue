<script setup lang="ts">
	import {
		Heart,
		Crown,
		Check,
		Star,
		MapPin,
		User,
		CircleX,
	} from "lucide-vue-next";
	import { Space } from "~/types/dataTypes";
	import { useFavorites } from "~/composables/useFavorites";
	import { useCoworkingSpaces } from "~/composables/useCoworkingSpaces";

	const toast = ref({
		show: false,
		message: "",
	});
	const { spaces, toggleAvailability } = useCoworkingSpaces();
	const handleReservationSuccess = (spaceId: number) => {
		toggleAvailability(spaceId, false);
		const spaceName =
			spaces.value.find((s) => s.id === spaceId)?.name || "Espace";
		toast.value = {
			show: true,
			message: `Votre réservation pour "${spaceName}" a été enregistrée avec succès.`,
		};
	};
	const {
		duration,
		totalCost,
		isValid,
		confirmReservation,
		cancelSelection,
		setSelectedSpace,
	} = useReservations(handleReservationSuccess);

	const { toggleFavorite } = useFavorites();
	const isFavorite = ref(false);
	const props = defineProps({
		space: Object as () => Space,
	});

	function handleFavorite() {
		toggleFavorite(props.space?.id!);
		isFavorite.value = !isFavorite.value;
	}

	// function handleClick() {
	// 	isValid.value = !isValid.value;
	// }
</script>

<template>
	<div
		class="w-66 h-full bg-white rounded-4xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col group"
	>
		<div class="w-full h-full">
			<!-- Image space  -->
			<div class="relative w-full h-56">
				<NuxtImg
					:src="props.space?.url"
					:alt="props.space?.name"
					class="w-full h-full object-cover absolute top-0 left-0 z-0"
				/>
				<div class="absolute top-6 left-2.5 flex flex-col gap-2">
					<div
						class="z-2 bg-orange-600 flex items-center justify-center px-2 py-2 gap-2 rounded-full text-white border-2 border-orange-600 shadow-2xs"
						v-if="props.space?.premium"
					>
						<Crown class="w-4 h-4" />
						<h3 class="text-[10px] font-bold uppercase">Premium</h3>
					</div>
					<div
						class="z-2 flex items-center justify-center px-2 py-2 gap-2 rounded-full text-white shadow-xs border-2"
						:class="
							props.space?.available
								? 'bg-green-500 border-green-500'
								: 'bg-red-500 border-red-500'
						"
					>
						<Check v-if="props.space?.available" class="w-4 h-4" />
						<CircleX v-else class="w-4 h-4" />
						<h3 class="text-[10px] font-bold uppercase">
							{{ props.space?.available ? "Disponible" : "Occupé" }}
						</h3>
					</div>
				</div>
				<button
					class="z-2 absolute top-5 right-5 rounded-full p-2 backdrop-blur-md transition-all active:scale-90"
					@click="handleFavorite"
					:class="
						isFavorite
							? 'text-white bg-red-500'
							: 'bg-white/20 text-white hover:bg-white/40 border border-white/20'
					"
				>
					<Heart class="w-5 h-5" />
				</button>
			</div>
			<!-- Other Infos Space -->
			<div>
				<div class="p-8 flex-1 flex flex-col">
					<div class="w-full h-20 flex items-start justify-between gap-2">
						<h3
							class="text-[20px] font-black text-gray-900 group-hover:text-orange-600 transition-colors"
						>
							{{ props.space?.name }}
						</h3>
						<div
							class="flex items-center text-yellow-500 font-black shrink-0 bg-yellow-50 px-2 py-1 rounded-lg gap-1"
						>
							<Star class="w-3 h-3" />
							<span class="text-xs font-bold">{{ props.space?.rating }}</span>
						</div>
					</div>
					<div
						class="flex items-center text-gray-400 text-xs font-bold gap-4 my-4"
					>
						<div class="flex items-center gap-1.5">
							<MapPin class="w-3 h-3" />
							<span>{{ props.space?.city }}</span>
						</div>
						<div class="flex items-center gap-1.5">
							<User class="w-3 h-3" />
							<span>{{ props.space?.capacity }} Pers.</span>
						</div>
					</div>
					<!-- Equipements -->
					<div class="w-full h-20 flex items-center justify-center">
						<div class="w-full flex flex-wrap gap-1.5">
							<span
								v-for="equipment in props.space?.equipments.slice(0, 3)"
								:key="equipment"
								class="text-[9px] bg-gray-50 text-gray-500 border border-gray-100 px-2 py-1 rounded-md font-black uppercase tracking-tighter"
							>
								{{ equipment }}
							</span>
							<span
								v-if="
									props.space?.equipments && props.space?.equipments?.length > 3
								"
								class="text-[9px] bg-gray-100 text-gray-400 px-2 py-1 rounded-md font-black"
							>
								+{{ props.space?.equipments?.length - 3 }}
							</span>
						</div>
					</div>

					<!-- Price & action -->
					<div class="flex flex-col items-start justify-between">
						<div class="flex items-center justify-start gap-1 mb-6">
							<span class="text-2xl font-black text-gray-900">{{
								props.space?.pricePerHour
							}}</span>
							<span
								class="text-[10px] text-gray-400 font-black uppercase tracking-widest"
								>Fcfa/h</span
							>
						</div>
						<button
							@click="setSelectedSpace(props.space as Space)"
							:disabled="!(props.space as Space)?.available"
							:class="
								(props.space as Space)?.available
									? 'w-full px-7 py-3 rounded-2xl font-black text-xs transition-all shadow-sm active:scale-95 bg-gray-900 text-white uppercase hover:bg-orange-600 hover:shadow-xl hover:shadow-emerald-500/10 cursor-pointer'
									: 'w-full px-7 py-3 rounded-2xl font-black text-xs transition-all shadow-sm active:scale-95 bg-gray-400 text-white uppercase cursor-not-allowed'
							"
						>
							{{ props.space?.available ? "Réserver" : "Occupé" }}
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
	<ReservationModal
		v-if="isValid"
		:space="space"
		:duration="duration"
		:totalCost="totalCost"
		:isValid="isValid"

		@update:duration="duration = $event"
		@confirm="confirmReservation"
		@close="cancelSelection"
	/>
	<Toast
		:show="toast.show"
		:message="toast.message"
		@close="toast.show = false"
	/>
</template>
