<script setup lang="ts">
	import { Search } from "lucide-vue-next";
	const props = defineProps({
		modelValue: String
	});

	const emit = defineEmits(['update:modelValue']);
</script>

<template>
	<div class="min-w-xl h-full flex items-center justify-center relative">
		<Search class="absolute text-gray-400 left-2" />
		<input
			type="text"
			name="search"
			id=""
			class="block w-full pl-12 pr-4 py-3.5 border border-gray-100 rounded-2xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 sm:text-sm transition-all shadow-sm"
			placeholder="Rechercher par nom, ville ou équipement..."
			:value="modelValue"
			@input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
		/>
	</div>
</template>
