<script setup lang="ts">
	import { Space } from "~/types/dataTypes";
	import { Search } from "lucide-vue-next";
	
	// Emit
	const emit = defineEmits(["previous-page", "next-page", "go-to-page","reset-filters","reserve","toggle-favorite"]);
	// Props
	const props = defineProps({
		isFavorite: {
			type: Function,
			default: () => false
		},
		totalPages: Number,
		currentPage: Number,
		hasPrev: Boolean,
		hasNext: Boolean,
		paginatedItems: Array,
	});
</script>

<template>
	<div v-if="paginatedItems && paginatedItems.length > 0" class="flex flex-col gap-12">
		<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
			<!-- Space Card -->
			<SpaceCard
				v-for="space in paginatedItems as Space[]"
				:key="space.id"
				:space="space"
				:isFavorite="props.isFavorite?.(space.id) || false"
				@reserve="$emit('reserve', $event)"
				@toggle-favorite="$emit('toggle-favorite', $event)"
			/>
		</div>
		<!-- Pagination -->
		<Pagination
			v-if="props.totalPages"
			:totalPages="props.totalPages"
			:currentPage="props.currentPage"
			:hasPrev="props.hasPrev"
			:hasNext="props.hasNext"
			@previous-page="
				$emit('previous-page', props.currentPage ? props.currentPage - 1 : 1)
			"
			@next-page="
				$emit('next-page', props.currentPage ? props.currentPage + 1 : 2)
			"
			@go-to-page="$emit('go-to-page', $event)"
		/>
	</div>
	<!-- Empty State -->
	<div
		v-else
		class="bg-white rounded-[3rem] p-20 text-center border border-dashed border-gray-100 shadow-sm"
	>
		<div
			class="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8"
		>
			<Search class="h-10 w-10 text-gray-200" />
		</div>
		<h3 class="text-2xl font-black text-gray-900 mb-2">
			Aucun espace ne correspond
		</h3>
		<p class="text-gray-400 max-w-sm mx-auto font-medium">
			Essayez d'ajuster vos filtres pour trouver ce que vous cherchez.
		</p>
		<button
			@click="$emit('reset-filters')"
			class="mt-10 px-8 py-3.5 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-black transition-all active:scale-95"
		>
			Effacer les filtres
		</button>
	</div>
</template>
