<script setup lang="ts">
import { DollarSign, Star, Building2, TrendingUp, MapPin, Globe,Zap } from 'lucide-vue-next';

defineProps<{
  stats: any;
}>();
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
    <!-- Total Capacity Card -->
    <div class="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
      <div class="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
      <div class="flex justify-between items-start relative z-10">
        <div>
          <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Capacité du Réseau</p>
          <h4 class="text-5xl font-black tracking-tighter">{{ stats.totalSpaces }}</h4>
        </div>
        <div class="p-4 bg-white/10 rounded-3xl border border-white/10">
          <Building2 class="h-8 w-8 text-emerald-400" />
        </div>
      </div>
      <div class="mt-8 flex items-center gap-4 relative z-10">
        <div class="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            class="h-full bg-emerald-400 rounded-full transition-all duration-1000" 
            :style="{ width: `${stats.availabilityRate}%` }"
          ></div>
        </div>
        <span class="text-[10px] font-black text-emerald-400 uppercase">{{ stats.availableSpaces }} LIBRES</span>
      </div>
    </div>

    <!-- Potential Revenue Card -->
    <div class="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col justify-between group">
      <div class="flex justify-between items-start">
        <div>
          <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Revenu Potentiel</p>
          <h4 class="text-4xl font-black text-gray-900 leading-none tracking-tighter">
            {{ (stats.totalPotentialRevenue || 0).toLocaleString('fr-FR') }} <span class="text-sm font-bold text-gray-300">FCFA</span>
          </h4>
        </div>
        <div class="p-4 bg-orange-50 rounded-3xl group-hover:scale-110 transition-transform">
          <DollarSign class="h-8 w-8 text-orange-600" />
        </div>
      </div>
      <div class="mt-8 flex items-center gap-3">
        <div v-if="stats.premiumCount > 0" class="bg-orange-500 text-white px-3 py-1.5 rounded-full text-[9px] font-black flex items-center gap-1.5 shadow-lg shadow-orange-500/20 uppercase tracking-widest">
          <Zap class="h-3 w-3" /> {{ stats.premiumCount }} PREMIUM
        </div>
        <span class="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Base Mensuelle</span>
      </div>
    </div>

    <!-- Satisfaction Score Card -->
    <div class="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col justify-between group">
      <div class="flex justify-between items-start">
        <div>
          <p class="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Score Satisfaction</p>
          <div class="flex items-baseline gap-2">
            <h4 class="text-5xl font-black text-gray-900 tracking-tighter">{{ stats.averageRating }}</h4>
            <span class="text-xl font-black text-gray-200">/ 5.0</span>
          </div>
        </div>
        <div class="p-4 bg-yellow-50 rounded-3xl group-hover:rotate-12 transition-transform">
          <Star class="h-8 w-8 text-yellow-500 fill-yellow-500" />
        </div>
      </div>
      <div class="mt-8 flex -space-x-2">
        <div 
          v-for="i in 5" 
          :key="i"
          class="w-8 h-8 rounded-full border-4 border-white flex items-center justify-center shadow-sm"
          :class="i <= Math.floor(stats.averageRating) ? 'bg-yellow-400' : 'bg-gray-100'"
        >
          <Star 
            name="lucide:star" 
            class="h-3 w-3" 
            :class="i <= Math.floor(stats.averageRating) ? 'text-white fill-current' : 'text-gray-300'" 
          />
        </div>
      </div>
    </div>

    <!-- Highlights -->
    <div class="bg-gray-50 border border-gray-100 p-6 rounded-[2.5rem] flex items-center gap-4">
      <div class="p-3 bg-white rounded-2xl shadow-sm">
        <TrendingUp class="h-6 w-6 text-purple-600" />
      </div>
      <div>
        <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Salle de Prestige</p>
        <p class="text-sm font-black text-gray-900 truncate max-w-[150px]">{{ stats.mostExpensiveSpace?.name || 'N/A' }}</p>
      </div>
    </div>

    <div class="bg-gray-50 border border-gray-100 p-6 rounded-[2.5rem] flex items-center gap-4">
      <div class="p-3 bg-white rounded-2xl shadow-sm">
        <MapPin class="h-6 w-6 text-emerald-600" />
      </div>
      <div>
        <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hub Majoritaire</p>
        <p class="text-sm font-black text-gray-900">{{ stats.mostRepresentedCity || 'N/A' }}</p>
      </div>
    </div>

    <div class="bg-gray-50 border border-gray-100 p-6 rounded-[2.5rem] flex items-center gap-4">
      <div class="p-3 bg-white rounded-2xl shadow-sm">
        <Globe name="lucide:globe" class="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest">Disponibilité</p>
        <p class="text-sm font-black text-gray-900">{{ stats.availableSpaces }} Espaces</p>
      </div>
    </div>
  </div>
</template>
