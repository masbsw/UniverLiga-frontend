<script setup>
const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  type: {
    type: String,
    required: true,
    validator: (value) => ['best', 'worst'].includes(value)
  }
});

const barColor = props.type === 'best' ? 'bg-green-500' : 'bg-red-500';
const title = props.type === 'best' ? 'Лучшие показатели' : 'Требуют внимания';
</script>

<template>
  <div class="bg-white rounded-lg p-4 shadow">
    <h3 class="text-lg font-semibold mb-4">{{ title }}</h3>
    <div class="space-y-4">
      <div 
        v-for="item in items" 
        :key="item.subcategoryId"
        class="space-y-1"
      >
        <div class="flex justify-between text-sm">
          <span class="font-medium">{{ item.name }}</span>
          <span class="text-gray-600">
            {{ item.avgRating.toFixed(1) }} · {{ item.count }} оценок
          </span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            class="h-2.5 rounded-full transition-all duration-300"
            :class="barColor"
            :style="{ width: `${(item.avgRating / 5) * 100}%` }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>