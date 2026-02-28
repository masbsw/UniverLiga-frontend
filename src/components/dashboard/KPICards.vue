<script setup>
import { computed } from 'vue';

const props = defineProps({
  kpis: {
    type: Object,
    required: true
  }
});

const kpiList = computed(() => {
  if (!props.kpis) return [];
  
  return [
    { 
      label: 'Всего ответов', 
      value: props.kpis.responses || 0
    },
    { 
      label: 'Авторов', 
      value: props.kpis.uniqueAuthors || 0
    },
    { 
      label: 'Сотрудников', 
      value: props.kpis.uniqueTargets || 0
    },
    { 
      label: 'Ср. оценка', 
      value: props.kpis.avgRating?.toFixed(1) || '0.0'
    },
    { 
      label: 'Позитив', 
      value: props.kpis ? `${(props.kpis.positiveShare * 100).toFixed(0)}%` : '0%'
    },
    { 
      label: 'Негатив', 
      value: props.kpis ? `${(props.kpis.negativeShare * 100).toFixed(0)}%` : '0%'
    }
  ];
});
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
    <div 
      v-for="kpi in kpiList" 
      :key="kpi.label"
      class="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow"
    >
      <div class="flex items-center justify-between mb-2">
        <span class="text-2xl">{{ kpi.icon }}</span>
        <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {{ kpi.label }}
        </span>
      </div>
      <div class="text-2xl font-bold" :class="kpi.textColor">
        {{ kpi.value }}
      </div>
    </div>
  </div>
</template>