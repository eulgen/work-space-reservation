import { ref, computed, watch, type Ref } from "vue";

export const usePagination = <T>(items: Ref<T[]>, itemsPerPage: number = 9) => {
	const currentPage = ref(1);

	// Reset to page 1 when items change
	watch(
		() => items.value.length,
		() => {
			currentPage.value = 1;
		},
	);

	const totalPages = computed(() => {
		return Math.ceil(items.value.length / itemsPerPage);
	});

	const paginatedItems = computed(() => {
		const start = (currentPage.value - 1) * itemsPerPage;
		return items.value.slice(start, start + itemsPerPage);
	});

	const goToPage = (page: number) => {
		currentPage.value = Math.max(1, Math.min(page, totalPages.value));
	};

	const nextPage = () => goToPage(currentPage.value + 1);
	const prevPage = () => goToPage(currentPage.value - 1);

	const hasNext = computed(() => currentPage.value < totalPages.value);
	const hasPrev = computed(() => currentPage.value > 1);

	return {
		paginatedItems,
		currentPage,
		totalPages,
		goToPage,
		nextPage,
		prevPage,
		hasNext,
		hasPrev,
	};
};
