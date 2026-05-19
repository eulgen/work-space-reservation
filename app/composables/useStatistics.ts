import { computed, type Ref } from "vue";
import type { Space } from "~/types/dataTypes";

export const useStatistics = (spaces: Ref<Space[]>) => {
	const totalSpaces = computed(() => spaces.value.length);

	const availableSpaces = computed(
		() => spaces.value.filter((s) => s.available).length,
	);

	// Calculate the total potential revenue by multiplying the price per hour by the capacity of each space and summing them up
	const totalPotentialRevenue = computed(() =>
		spaces.value.reduce(
			(acc, s) => acc + s.pricePerHour * s.capacity,
			0,
		),
	);

	const mostExpensiveSpace = computed(() =>
		spaces.value.length === 0
			? null
			: [...spaces.value].sort((a, b) => b.pricePerHour - a.pricePerHour)[0],
	);

	const mostRepresentedCity = computed(() => {
		if (spaces.value.length === 0) return null;
		const cities: Record<string, number> = {};
		spaces.value.forEach((s) => {
			cities[s.city] = (cities[s.city] || 0) + 1;
		});
		const sorted = Object.entries(cities).sort((a, b) => b[1] - a[1]);
		return sorted[0] ? sorted[0][0] : null;
	});

	const averageRating = computed(() => {
		if (spaces.value.length === 0) return 0;
		const sum = spaces.value.reduce((acc, s) => acc + s.rating, 0);
		return Number((sum / spaces.value.length).toFixed(1));
	});

	const premiumCount = computed(
		() => spaces.value.filter((s) => s.premium).length,
	);

	const availabilityRate = computed(() => {
		if (totalSpaces.value === 0) return 0;
		return Math.round((availableSpaces.value / totalSpaces.value) * 100);
	});

	return {
		totalSpaces,
		availableSpaces,
		totalPotentialRevenue,
		mostExpensiveSpace,
		mostRepresentedCity,
		averageRating,
		premiumCount,
		availabilityRate,
	};
};
