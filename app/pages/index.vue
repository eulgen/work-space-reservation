<script setup lang="ts">
	import { useStatistics } from "~/composables/useStatistics";
	import ListSpaceCard from "~/components/ListSpaceCard.vue";
	import { ref } from "vue";
	import SpaceFilters from "~/components/SpaceFilters.vue";
	import Dashboard from "~/components/Dashboard.vue";

	const { spaces, toggleAvailability } = useCoworkingSpaces();
	const toast = ref({
		show: false,
		message: "",
	});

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
		history,
		selectedSpace,
		duration,
		totalCost,
		isValid,
		confirmReservation,
		cancelSelection,
		setSelectedSpace,
	} = useReservations(handleReservationSuccess);

	const reservationValues = ref({
		toast,
		duration,
		totalCost,
		isValid,
		confirmReservation,
		cancelSelection,
		setSelectedSpace,
	} as Object);

	const {
		search,
		city,
		maxPrice,
		minCapacity,
		minRating,
		showOnlyAvailable,
		showOnlyPremium,
		selectedEquipments,
		filteredSpaces,
		cities,
		allEquipments,
		resetFilters,
	} = useFilters(spaces);

	const {
		prevPage,
		nextPage,
		goToPage,
		totalPages,
		currentPage,
		hasPrev,
		hasNext,
		paginatedItems,
	} = usePagination(ref(filteredSpaces), 6);

	const {
		availableSpaces,
		totalPotentialRevenue,
		mostExpensiveSpace,
		mostRepresentedCity,
		averageRating,
		premiumCount,
		availabilityRate,
	} = useStatistics(ref(filteredSpaces));

	const statsData = computed(() => ({
		totalSpaces: filteredSpaces.value.length,
		availableSpaces: availableSpaces.value,
		totalPotentialRevenue: totalPotentialRevenue.value,
		mostExpensiveSpace: mostExpensiveSpace.value,
		mostRepresentedCity: mostRepresentedCity.value,
		averageRating: averageRating.value,
		premiumCount: premiumCount.value,
		availabilityRate: availabilityRate.value,
	}));

	const emit = defineEmits(["history-reservation"]);
	definePageMeta({
		layout: "default",
		props: {
			search: search,
		},
	});

	const currentView = inject("currentView") as any;
	watch(currentView, () => {
		console.log("currentView : ", currentView.value);
	});
</script>

<template>
	<!-- <ReservationModal
		v-if="isValid"
		:space="selectedSpace"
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
	/> -->
	<Transition
		mode="out-in"
		enter-active-class="transition duration-500 ease-out"
		enter-from-class="opacity-0 translate-y-8"
		enter-to-class="opacity-100 translate-y-0"
		leave-active-class="transition duration-300 ease-in"
		leave-from-class="opacity-100 translate-y-0"
		leave-to-class="opacity-0 -translate-y-8"
	>
		<div
			v-if="currentView === 'explore'"
			key="explore"
			class="max-w-7xl h-auto flex flex-row gap-12 mx-auto"
		>
			<aside class="w-80 h-120 shrink-0">
				<div class="w-full h-full space-y-4 p-4">
					<SpaceFilters
						:cities="cities"
						:all-equipments="allEquipments"
						:selected-city="city"
						:selected-equipments="selectedEquipments"
						:max-price="maxPrice"
						:min-capacity="minCapacity"
						:min-rating="minRating"
						:show-only-available="showOnlyAvailable"
						:show-only-premium="showOnlyPremium"
						@reset="resetFilters"
						@update:selected-city="city = $event"
						@update:selected-equipments="selectedEquipments = $event"
						@update:max-price="maxPrice = $event"
						@update:min-capacity="minCapacity = $event"
						@update:min-rating="minRating = $event"
						@update:show-only-available="showOnlyAvailable = $event"
						@update:show-only-premium="showOnlyPremium = $event"
					/>
				</div>
			</aside>
			<section class="h-full flex-1 space-y-4">
				<div class="flex items-center justify-between">
					<div>
						<h2 class="text-4xl font-black tracking-tighter">
							Salles de travail
						</h2>
						<p
							class="text-xs uppercase text-gray-400 tracking-widest font-bold"
						>
							{{ filteredSpaces.length }} RÉSULTATS TROUVÉS • PAGE
							{{ currentPage }} SUR
							{{ totalPages }}
						</p>
					</div>
					<div
						class="flex items-center justify-center bg-green-100 gap-4 p-2 rounded-full"
					>
						<div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
						<p class="text-[10px] uppercase text-green-400 font-bold">
							Directement réservable
						</p>
					</div>
				</div>
				<div class="flex flex-col gap-12 w-full h-full">
					<!-- List Space -->
					<ListSpaceCard
						:total-pages="totalPages"
						:current-page="currentPage"
						:has-prev="hasPrev"
						:has-next="hasNext"
						:paginated-items="paginatedItems"
						@previous-page="prevPage"
						@next-page="nextPage"
						@go-to-page="goToPage"
						@reset-filters="resetFilters"
					/>
				</div>
			</section>
		</div>
		<div v-else key="dashboard">
			<Dashboard :stats="statsData" :history="[]" />
		</div>
	</Transition>
</template>
