<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue';
import { X, CheckCircle2 } from 'lucide-vue-next';

const props = defineProps<{
  show: boolean;
  message: string;
  duration?: number;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

let timer: any = null;

const startTimer = () => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    emit('close');
  }, props.duration || 5000);
};

onMounted(() => {
  if (props.show) startTimer();
});

onUnmounted(() => {
  if (timer) clearTimeout(timer);
});

watch(() => props.show, (newVal) => {
  if (newVal) startTimer();
});
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0 -translate-y-4 translate-x-4"
    enter-to-class="opacity-100 translate-y-0 translate-x-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100 scale-100"
    leave-to-class="opacity-0 scale-95"
  >
    <div v-if="show" class="fixed top-24 right-6 z-10 max-w-sm w-full bg-white rounded-2xl shadow-2xl border border-emerald-100 p-6 flex items-start gap-4">
      <div class="bg-emerald-100 p-3 rounded-full">
        <CheckCircle2 class="h-6 w-6 text-emerald-600" />
      </div>
      <div class="flex-1">
        <h4 class="text-gray-900 font-bold text-sm tracking-tight">Réservation réussie !</h4>
        <p class="text-gray-500 text-xs mt-1.5 leading-relaxed font-medium">{{ message }}</p>
      </div>
      <button @click="$emit('close')" class="text-gray-300 hover:text-gray-600 transition-colors bg-gray-50 p-2 rounded-full">
        <X class="h-4 w-4" />
      </button>
    </div>
  </Transition>
</template>
