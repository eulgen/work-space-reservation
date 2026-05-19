<script setup lang="ts">
		import {
		ChevronLeft,
		ChevronRight,
		Space as SpaceIcon,
	} from "lucide-vue-next";

  defineProps({
		totalPages: Number,
		currentPage: Number,
		hasPrev: Boolean,
		hasNext: Boolean,
	});

</script>

<template>
	<!-- Pagination -->
	<div
		v-if="totalPages"
		class="flex items-center justify-center gap-2 pb-12"
	>
		<button
			@click="
				$emit('previous-page', currentPage ? currentPage - 1 : 1)
			"
			:disabled="!hasPrev"
			class="p-4 rounded-2xl border border-gray-100 transition-all active:scale-90 cursor-pointer"
			:class="
				hasPrev
					? 'bg-white text-gray-900 shadow-sm hover:bg-gray-50'
					: 'bg-gray-50 text-gray-200 cursor-not-allowed'
			"
		>
			<ChevronLeft class="h-5 w-5" />
		</button>

		<div class="flex items-center gap-1.5">
			<button
				v-for="page in totalPages"
				:key="page"
				@click="$emit('go-to-page', page)"
				class="w-12 h-12 rounded-2xl transition-all font-black text-sm cursor-pointer"
				:class="
					currentPage === page
						? 'bg-orange-500 text-white shadow-xl shadow-orange-500/20'
						: 'bg-white text-gray-400 hover:bg-gray-50 border border-gray-100'
				"
			>
				{{ page }}
			</button>
		</div>

		<button
			@click="$emit('next-page', currentPage ? currentPage + 1 : 2)"
			:disabled="!hasNext"
			class="p-4 rounded-2xl border border-gray-100 transition-all active:scale-90 cursor-pointer"
			:class="
				hasNext
					? 'bg-white text-gray-900 shadow-sm hover:bg-gray-50'
					: 'bg-gray-50 text-gray-200 cursor-not-allowed'
			"
		>
			<ChevronRight class="h-5 w-5" />
		</button>
	</div>
</template>
