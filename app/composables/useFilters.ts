import { ref, computed, type Ref } from "vue";
import type { Space } from "~/types/dataTypes";

export const useFilters = (spaces: Ref<Space[]>) => {
	const search = ref("");
	const city = ref("");
	const maxPrice = ref(10000);
	const minCapacity = ref(0);
	const minRating = ref(0);
	const showOnlyAvailable = ref(false);
	const showOnlyPremium = ref(false);
	const selectedEquipments = ref<string[]>([]);

	const filteredSpaces = computed(() => {
		return spaces.value.filter((space) => {
			const matchesSearch =
				space.name.toLowerCase().includes(search.value.toLowerCase()) ||
				space.city.toLowerCase().includes(search.value.toLowerCase()) ||
				space.equipments.some((e) =>
					e.toLowerCase().includes(search.value.toLowerCase()),
				);

			const matchesCity = !city.value || space.city === city.value;
			const matchesPrice = space.pricePerHour <= maxPrice.value;
			const matchesCapacity = space.capacity >= minCapacity.value;
			const matchesRating = space.rating >= minRating.value;
			const matchesAvailability = !showOnlyAvailable.value || space.available;
			const matchesPremium = !showOnlyPremium.value || space.premium;
			const matchesEquipments =
				selectedEquipments.value.length === 0 ||
				selectedEquipments.value.every((e) => space.equipments.includes(e));

			return (
				matchesSearch &&
				matchesCity &&
				matchesPrice &&
				matchesCapacity &&
				matchesRating &&
				matchesAvailability &&
				matchesPremium &&
				matchesEquipments
			);
		});
	});

	const cities = computed(() => {
		return Array.from(new Set(spaces.value.map((s) => s.city)));
	});

	const allEquipments = computed(() => {
		const equipSet = new Set<string>();
		spaces.value.forEach((space) => {
			space.equipments.forEach((equip) => equipSet.add(equip));
		});
		return Array.from(equipSet).sort();
	});

	const resetFilters = () => {
		search.value = "";
		city.value = "";
		maxPrice.value = 10000;
		minCapacity.value = 0;
		minRating.value = 0;
		showOnlyAvailable.value = false;
		showOnlyPremium.value = false;
		selectedEquipments.value = [];
	};

	return {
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
	};
};
