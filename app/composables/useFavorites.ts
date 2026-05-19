import { ref, computed } from "vue";

export const useFavorites = () => {
	const favorites = ref<number[]>([]);

	const isFavorite = (id: number) => favorites.value.includes(id);

	const toggleFavorite = (id: number) => {
		const index = favorites.value.indexOf(id);
		if (index === -1) {
			favorites.value.push(id);
		} else {
			favorites.value.splice(index, 1);
		}
	};

	const favoritesCount = computed(() => favorites.value.length);

	return {
		favorites,
		isFavorite,
		toggleFavorite,
		favoritesCount,
	};
};
