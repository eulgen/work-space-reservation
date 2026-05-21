<script setup lang="ts">
	import { Heart, LayoutGrid, ChartPie } from "lucide-vue-next";
	import { useFavorites } from "~/composables/useFavorites";

	const currentView = ref("explore");
	provide("currentView", currentView);
	const { favoritesCount, toggleFavorite, isFavorite } = useFavorites();
	provide("toggleFavorite", toggleFavorite);
	provide("isFavorite", isFavorite);
	const props = defineProps({
		search: String,
	});
</script>

<template>
	<header
		class="w-full h-32 flex items-center justify-around gap-4 border-b-2 border-gray-100 shadow-sm shadow-gray-100"
	>
		<div>
			<Logo />
		</div>
		<div>
			<SearchBar v-model="props.search" />
		</div>
		<nav
			class="flex items-center gap-2 bg-gray-50 p-1.5 rounded-[2rem] border border-gray-100"
		>
			<button
				@click="currentView = 'explore'"
				class="flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all"
				:class="
					currentView === 'explore'
						? 'bg-white text-orange-600 shadow-xl shadow-gray-200 border border-gray-100'
						: 'text-gray-400 hover:text-gray-600'
				"
			>
				<LayoutGrid class="w-4 h-4" /> Explorer
			</button>

			<button
				@click="currentView = 'dashboard'"
				class="flex items-center gap-2.5 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all"
				:class="
					currentView === 'dashboard'
						? 'bg-white text-orange-600 shadow-xl shadow-gray-200 border border-gray-100'
						: 'text-gray-400 hover:text-gray-600'
				"
			>
				<ChartPie class="w-4 h-4" /> Dashboard
			</button>

			<div class="h-6 w-px bg-gray-200 mx-2"></div>

			<div
				class="flex items-center gap-3 px-4 py-2 bg-white rounded-2xl border border-gray-100 shadow-sm"
			>
				<Heart class="w-4 h-4 text-orange-600" />
				<span class="text-xs font-black">{{ favoritesCount }}</span>
			</div>
		</nav>
	</header>
	<main class="w-full mx-auto py-16 px-8 bg-gray-100">
		<slot />
	</main>
	<footer
		class="flex items-center justify-between p-10 border-t-2 border-gray-100 shadow-sm shadow-gray-100"
	>
		<div class="flex items-center">
			<Logo />
		</div>
		<p class="text-gray-500 text-[14px]">
			© 2026 Innovation pour le Coworking. Tous droits réservés.
		</p>
		<div class="text-gray-500 text-[14px] flex items-center gap-10 font-bold">
			<p><NuxtLink to="/">Confidentialité</NuxtLink></p>
			<p><NuxtLink to="/">Support</NuxtLink></p>
		</div>
	</footer>
</template>
