<script setup lang="ts">
	import type { Reservation } from "~/types/dataTypes";
	import { History, Calendar, Grid } from "lucide-vue-next";
	import StatisticsPanel from "./StatisticsPanel.vue";

	defineProps<{
		stats: any;
		history: Reservation[];
	}>();
</script>

<template>
	<div class="space-y-16">
		<!-- Statistics Overview -->
		<StatisticsPanel :stats="stats" />

		<div class="grid grid-cols-1 xl:grid-cols-3 gap-12">
			<!-- Recent History -->
			<div class="xl:col-span-2 space-y-8">
				<div class="flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div class="p-3 bg-white rounded-2xl">
							<History class="h-6 w-6 text-emerald-400" />
						</div>
						<h2 class="text-2xl font-black text-gray-900 tracking-tight">
							Historique des Réservations
						</h2>
					</div>
					<span
						class="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-black uppercase rounded-lg border border-gray-100 italic"
						>Temps réel</span
					>
				</div>

				<div v-if="history.length > 0" class="space-y-4">
					<div
						v-for="res in history"
						:key="res.id"
						class="bg-white p-8 rounded-[2.5rem] border border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-500"
					>
						<div class="flex items-center gap-6">
							<div
								class="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 border border-gray-100"
							>
								<Calendar class="h-8 w-8 text-orange-500" />
							</div>
							<div>
								<h4 class="font-black text-gray-900 text-lg">
									{{ res.spaceName }}
								</h4>
								<div class="flex items-center gap-3 mt-1">
									<span
										class="text-xs font-bold text-gray-400 uppercase tracking-widest"
										>{{ res.duration }} Heures</span
									>
									<span class="w-1 h-1 bg-gray-200 rounded-full"></span>
									<span class="text-xs font-bold text-orange-600 font-mono">
										{{
											new Date(res.date).toLocaleDateString("fr-FR", {
												day: "numeric",
												month: "long",
											})
										}}
									</span>
								</div>
							</div>
						</div>
						<div class="flex flex-col items-end gap-1">
							<span class="text-2xl font-black text-gray-900">
								{{ (res.totalCost || 0).toLocaleString("fr-FR") }}
								<span class="text-[10px]">FCFA</span>
							</span>
							<span
								class="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-tighter"
								>Confirmé</span
							>
						</div>
					</div>
				</div>

				<!-- Empty History -->
				<div
					v-else
					class="bg-gray-50 rounded-[3rem] p-16 text-center border-2 border-dashed border-gray-200"
				>
					<div
						class="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
					>
						<Grid class="h-10 w-10 text-gray-200" />
					</div>
					<h3 class="text-xl font-black text-gray-900 mb-2">
						Aucune activité récente
					</h3>
					<p class="text-gray-400 max-w-xs mx-auto font-medium">
						Réservez votre première salle pour voir vos statistiques et votre
						historique ici.
					</p>
				</div>
			</div>

			<!-- Side Cards -->
			<div class="space-y-8">
				<!-- Loyalty Card -->
				<div
					class="bg-gradient-to-br from-orange-500 to-pink-600 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group"
				>
					<div
						class="absolute -right-10 -bottom-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-700"
					></div>
					<p
						class="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-4"
					>
						Programme de Fidélité
					</p>
					<h3 class="text-3xl font-black mb-6 leading-tight tracking-tight">
						Réduisez vos coûts de 20%
					</h3>
					<button
						class="bg-white text-orange-600 px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:-translate-y-1 transition-all active:scale-95"
					>
						Devenir VIP
					</button>
				</div>

				<!-- Network Updates -->
				<div
					class="bg-white rounded-[3rem] p-10 border border-gray-100 shadow-sm space-y-6"
				>
					<h4
						class="font-black text-gray-900 uppercase tracking-widest text-xs"
					>
						Mise à jour Réseau
					</h4>
					<div class="space-y-4">
						<div v-for="i in 3" :key="i" class="flex gap-4 items-start group">
							<div
								class="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 shrink-0 group-hover:scale-150 transition-all"
							></div>
							<p
								class="text-xs text-gray-500 font-medium leading-relaxed group-hover:text-gray-900 transition-colors"
							>
								Nouvel espace coworking ouvert à
								<span class="font-bold text-gray-900">Yaoundé Bastos</span> avec
								vue panoramique.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
