<script setup lang="ts"></script>

<template>
	<aside class="w-80 h-120 shrink-0">
		<div class="w-full h-full space-y-4 p-4">
			<SpaceFilters
				:cities="cities"
				:all-equipments="allEquipments"
				:selected-city="city"
				:selected-equipments="selectedEquipments"
				:max-price="maxPrice"
				:min-capacity="minCapacity"
				:min-rating="minRating"
				:show-only-available="showOnlyAvailable"
				:show-only-premium="showOnlyPremium"
				@reset="resetFilters"
				@update:selected-city="city = $event"
				@update:selected-equipments="selectedEquipments = $event"
				@update:max-price="maxPrice = $event"
				@update:min-capacity="minCapacity = $event"
				@update:min-rating="minRating = $event"
				@update:show-only-available="showOnlyAvailable = $event"
				@update:show-only-premium="showOnlyPremium = $event"
			/>
		</div>
	</aside>
	<section class="h-full flex-1 space-y-4">
		<div class="flex items-center justify-between">
			<div>
				<h2 class="text-4xl font-black tracking-tighter">Salles de travail</h2>
				<p class="text-xs uppercase text-gray-400 tracking-widest font-bold">
					{{ filteredSpaces.length }} RÉSULTATS TROUVÉS • PAGE
					{{ currentPage }} SUR
					{{ totalPages }}
				</p>
			</div>
			<div
				class="flex items-center justify-center bg-green-100 gap-4 p-2 rounded-full"
			>
				<div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
				<p class="text-[10px] uppercase text-green-400 font-bold">
					Directement réservable
				</p>
			</div>
		</div>
		<div class="flex flex-col gap-12 w-full h-full">
			<!-- List Space -->
			<ListSpaceCard
				:total-pages="totalPages"
				:current-page="currentPage"
				:has-prev="hasPrev"
				:has-next="hasNext"
				:paginated-items="paginatedItems"
				@previous-page="prevPage"
				@next-page="nextPage"
				@go-to-page="goToPage"
				@reset-filters="resetFilters"
			/>
		</div>
	</section>
</template>
