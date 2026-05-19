import { ref, computed } from "vue";
import type { Space, Reservation } from "~/types/dataTypes";

export const useReservations = (
	onReservationConfirmed: (spaceId: number) => void,
) => {
	const selectedSpace = ref<Space | null>(null);
	const duration = ref(1);
	const history = ref<Reservation[]>([]);

	const totalCost = computed(() => {
		if (!selectedSpace.value) return 0;
		return selectedSpace.value.pricePerHour * duration.value;
	});

	const isValid = computed(() => {
		return (
			selectedSpace.value !== null &&
			selectedSpace.value.available &&
			duration.value > 0
		);
	});

	const confirmReservation = () => {
		if (!isValid.value || !selectedSpace.value) return;

		const reservation: Reservation = {
			id: Math.random().toString(36).substring(2, 9),
			spaceId: selectedSpace.value.id,
			spaceName: selectedSpace.value.name,
			duration: duration.value,
			totalCost: totalCost.value,
			date: new Date().toISOString(),
		};

		history.value.unshift(reservation);
		onReservationConfirmed(selectedSpace.value.id);

		// Reset selection
		selectedSpace.value = null;
		duration.value = 1;
	};

	const cancelSelection = () => {
		selectedSpace.value = null;
		duration.value = 1;
	};

	const setSelectedSpace = (space: Space) => {
		selectedSpace.value = space;
	};

	return {
		selectedSpace,
		duration,
		history,
		totalCost,
		isValid,
		confirmReservation,
		cancelSelection,
		setSelectedSpace,
	};
};
