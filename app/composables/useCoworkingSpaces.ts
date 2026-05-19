import { ref } from "vue";
import type { Space } from "~/types/dataTypes";
import { initialSpaces } from "../data/spaces";

export const useCoworkingSpaces = () => {
	const spaces = ref<Space[]>(initialSpaces);

	const toggleAvailability = (id: number, status: boolean) => {
		const space = spaces.value.find((s) => s.id === id);
		if (space) {
			space.available = status;
		}
	};

	return {
		spaces,
		toggleAvailability,
	};
};
