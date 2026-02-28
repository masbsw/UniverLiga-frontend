<script setup>
import { ref, computed, watch } from 'vue';

const emit = defineEmits(['period-change']);

const presetPeriods = [
  { id: 'week', label: 'Неделя' },
  { id: 'month', label: 'Месяц' },
  { id: 'quarter', label: 'Квартал' },
  { id: 'halfYear', label: 'Полугодие' },
  { id: 'year', label: 'Год' },
  { id: 'custom', label: 'Свой период' }
];

const selectedPreset = ref('halfYear');
const customFrom = ref('');
const customTo = ref('');
const showCustom = ref(false);

const dateRange = computed(() => {
  const today = new Date();
  let from = new Date();
  let to = new Date();

  switch(selectedPreset.value) {
    case 'week':
      from.setDate(today.getDate() - 7);
      break;
    case 'month':
      from.setMonth(today.getMonth() - 1);
      break;
    case 'quarter':
      from.setMonth(today.getMonth() - 3);
      break;
    case 'halfYear':
      from.setMonth(today.getMonth() - 6);
      break;
    case 'year':
      from.setFullYear(today.getFullYear() - 1);
      break;
    case 'custom':
      return { from: customFrom.value, to: customTo.value };
  }

  return {
    from: from.toISOString().split('T')[0],
    to: to.toISOString().split('T')[0]
  };
});

const applyPeriod = () => {
  emit('period-change', dateRange.value);
};

watch(selectedPreset, (val) => {
  showCustom.value = val === 'custom';
});
</script>

<template>
  <div class="bg-white p-4 rounded-lg shadow mb-6">
    <div class="flex flex-wrap items-end gap-4">
      <div class="flex-1 min-w-[200px]">
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Период
        </label>
        <select 
          v-model="selectedPreset"
          class="w-full border rounded-md px-3 py-2 bg-white"
        >
          <option 
            v-for="period in presetPeriods" 
            :key="period.id" 
            :value="period.id"
          >
            {{ period.label }}
          </option>
        </select>
      </div>
      
      <div v-if="showCustom" class="flex gap-4 flex-1">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">С</label>
          <input 
            type="date" 
            v-model="customFrom"
            class="border rounded-md px-3 py-2"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">По</label>
          <input 
            type="date" 
            v-model="customTo"
            class="border rounded-md px-3 py-2"
          >
        </div>
      </div>

      <button 
        @click="applyPeriod"
      >
        Применить
      </button>
    </div>
  </div>
</template>