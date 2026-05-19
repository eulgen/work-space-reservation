<script setup lang="ts">
	import { Funnel, MapPin, Box, Users, Star } from "lucide-vue-next";

	// const props = defineProps<{
	// 	cities: string[];
	// 	allEquipments: string[];
	// 	selectedCity: string;
	// 	selectedEquipments: string[];
	// 	maxPrice: number;
	// 	minCapacity: number;
	// 	minRating: number;
	// 	showOnlyAvailable: boolean;
	// 	showOnlyPremium: boolean;
	// }>();

	const props = defineProps({
		cities: {
			type: Array as PropType<string[]>,
			required: true,
		},
		allEquipments: {
			type: Array as PropType<string[]>,
			required: true,
		},
		selectedCity: {
			type: String,
			required: true,
		},
		selectedEquipments: {
			type: Array as PropType<string[]>,
			required: true,
		},
		maxPrice: {
			type: Number,
			required: true,
		},
		minCapacity: {
			type: Number,
			required: true,
		},
		minRating: {
			type: Number,
			required: true,
		},
		showOnlyAvailable: {
			type: Boolean,
			required: true,
		},
		showOnlyPremium: {
			type: Boolean,
			required: true,
		},
	});

	// const emit = defineEmits<{
	// 	(e: "update:selectedCity", val: string): void;
	// 	(e: "update:selectedEquipments", val: string[]): void;
	// 	(e: "update:maxPrice", val: number): void;
	// 	(e: "update:minCapacity", val: number): void;
	// 	(e: "update:minRating", val: number): void;
	// 	(e: "update:showOnlyAvailable", val: boolean): void;
	// 	(e: "update:showOnlyPremium", val: boolean): void;
	// 	(e: "reset"): void;
	// }>();

	const emit = defineEmits([
		"update:selectedCity",
		"update:selectedEquipments",
		"update:maxPrice",
		"update:minCapacity",
		"update:minRating",
		"update:showOnlyAvailable",
		"update:showOnlyPremium",
		"reset",
	])

	const toggleEquipment = (equip: string) => {
		const newSelection = [...props.selectedEquipments];
		const index = newSelection.indexOf(equip);
		if (index === -1) {
			newSelection.push(equip);
		} else {
			newSelection.splice(index, 1);
		}
		emit("update:selectedEquipments", newSelection);
	};
</script>

<template>
	<div class="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-8 top-32 max-h-auto sticky overflow-y-auto custom-scrollbar">
		<!-- Title -->
		<div class="flex items-center gap-2 mb-2">
			<Funnel class="h-5 w-5 text-orange-600" />
			<h2 class="text-lg font-bold text-gray-900">Filtres</h2>
		</div>

		<!-- City Filter -->
		<div class="space-y-3">
			<label
				class="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest"
			>
				<MapPin class="h-4 w-4" /> Ville
			</label>
			<select
				class="w-full p-3.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 transition-all outline-none"
				:value="selectedCity"
				@change="
					$emit(
						'update:selectedCity',
						($event.target as HTMLSelectElement).value,
					)
				"
			>
				<option value="">Toutes les villes</option>
				<option v-for="city in cities" :key="city" :value="city">
					{{ city }}
				</option>
			</select>
		</div>

		<!-- Equipment Multi-select -->
		<div class="space-y-4">
			<label
				class="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest"
			>
				<Box class="h-4 w-4" /> Équipements
			</label>
			<div class="flex flex-wrap gap-2">
				<button
					v-for="equip in allEquipments"
					:key="equip"
					@click="toggleEquipment(equip)"
					class="px-3 py-2 text-[10px] font-black rounded-xl transition-all border shrink-0 uppercase tracking-tight"
					:class="
						selectedEquipments.includes(equip)
							? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20'
							: 'bg-white text-gray-400 border-gray-100 hover:border-orange-200'
					"
				>
					{{ equip }}
				</button>
			</div>
		</div>

		<!-- Price Range -->
		<div class="space-y-3">
			<label class="text-xs font-black text-gray-400 uppercase tracking-widest"
				>Prix Max (FCFA/h)</label
			>
			<div class="space-y-2">
				<input
					type="range"
					min="0"
					max="10000"
					step="500"
					class="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
					:value="maxPrice"
					@input="
						$emit(
							'update:maxPrice',
							parseInt(($event.target as HTMLInputElement).value),
						)
					"
				/>
				<div
					class="flex justify-between text-[10px] font-black text-orange-600 font-mono"
				>
					<span>0</span>
					<span>{{ (maxPrice || 0).toLocaleString("fr-FR") }} FCFA</span>
				</div>
			</div>
		</div>

		<!-- Capacity Filters -->
		<div class="space-y-3">
			<label
				class="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest"
			>
				<Users name="lucide:users" class="h-4 w-4" /> Capacité Min
			</label>
			<div class="grid grid-cols-5 gap-2">
				<button
					v-for="cap in [0, 5, 10, 20, 30]"
					:key="cap"
					@click="$emit('update:minCapacity', cap)"
					class="py-2 text-[10px] font-bold rounded-lg transition-all"
					:class="
						minCapacity === cap
							? 'bg-gray-900 text-white shadow-lg'
							: 'bg-gray-50 text-gray-500 hover:bg-gray-100'
					"
				>
					{{ cap }}+
				</button>
			</div>
		</div>

		<!-- Rating Filters -->
		<div class="space-y-3">
			<label
				class="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest"
			>
				<Star class="h-4 w-4" /> Note Min
			</label>
			<div class="grid grid-cols-4 gap-2">
				<button
					v-for="rating in [0, 3, 4, 4.5]"
					:key="rating"
					@click="$emit('update:minRating', rating)"
					class="py-2 text-[10px] font-bold rounded-lg transition-all"
					:class="
						minRating === rating
							? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
							: 'bg-gray-50 text-gray-500 hover:bg-gray-100'
					"
				>
					{{ rating === 0 ? "Off" : rating + "★" }}
				</button>
			</div>
		</div>

		<!-- Toggles -->
		<div class="pt-6 space-y-4 border-t border-gray-100">
			<label class="flex items-center gap-3 cursor-pointer group">
				<div class="relative">
					<input
						type="checkbox"
						class="sr-only"
						:checked="showOnlyAvailable"
						@change="
							$emit(
								'update:showOnlyAvailable',
								($event.target as HTMLInputElement).checked,
							)
						"
					/>
					<div
						class="w-10 h-6 rounded-full transition-all"
						:class="showOnlyAvailable ? 'bg-emerald-500' : 'bg-gray-200'"
					></div>
					<div
						class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"
						:class="showOnlyAvailable ? 'translate-x-4' : ''"
					></div>
				</div>
				<span class="text-sm text-gray-700 font-bold">Disponibles</span>
			</label>

			<label class="flex items-center gap-3 cursor-pointer group">
				<div class="relative">
					<input
						type="checkbox"
						class="sr-only"
						:checked="showOnlyPremium"
						@change="
							$emit(
								'update:showOnlyPremium',
								($event.target as HTMLInputElement).checked,
							)
						"
					/>
					<div
						class="w-10 h-6 rounded-full transition-all"
						:class="showOnlyPremium ? 'bg-orange-500' : 'bg-gray-200'"
					></div>
					<div
						class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all"
						:class="showOnlyPremium ? 'translate-x-4' : ''"
					></div>
				</div>
				<span class="text-sm text-gray-700 font-bold">Premium</span>
			</label>
		</div>

		<!-- Reset Button -->
		<button
			@click="$emit('reset')"
			class="w-full py-4 bg-gray-50 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 border border-dashed border-gray-200"
		>
			Réinitialiser les filtres
		</button>
	</div>
</template>
