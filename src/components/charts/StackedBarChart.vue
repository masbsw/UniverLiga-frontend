<script setup>
import { onMounted, onBeforeUnmount, watch } from "vue";
import Chart from "chart.js/auto";

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  horizontal: {
    type: Boolean,
    default: false
  },
  showTotal: {
    type: Boolean,
    default: true
  },
  labelKey: {
    type: String,
    default: "displayName"
  }
});

const emit = defineEmits(['item-click']);

let chartInstance = null;
let canvasId = `stacked-chart-${Math.random().toString(36).substr(2, 9)}`;

onMounted(() => {
  setTimeout(() => createChart(), 0);
});

onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy();
  }
});

watch(() => props.items, () => {
  if (chartInstance) {
    chartInstance.data.labels = props.items.map(item => item[props.labelKey]);
    chartInstance.data.datasets[0].data = props.items.map(item => item.positive || 0);
    chartInstance.data.datasets[1].data = props.items.map(item => item.negative || 0);
    chartInstance.update();
  }
}, { deep: true });

const createChart = () => {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  if (chartInstance) {
    chartInstance.destroy();
  }

  const datasets = [
    {
      label: 'Позитивные',
      data: props.items.map(item => item.positive || 0),
      backgroundColor: 'rgba(34, 197, 94, 0.7)',
      borderColor: 'rgb(34, 197, 94)',
      borderWidth: 1,
      stack: 'stack0'
    },
    {
      label: 'Негативные',
      data: props.items.map(item => item.negative || 0),
      backgroundColor: 'rgba(239, 68, 68, 0.7)',
      borderColor: 'rgb(239, 68, 68)',
      borderWidth: 1,
      stack: 'stack0'
    }
  ];

  chartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: props.items.map(item => item[props.labelKey]),
      datasets: datasets
    },
    options: {
      indexAxis: props.horizontal ? 'y' : 'x',
      responsive: true,
      maintainAspectRatio: false,
      onClick: (event, elements) => {
        if (elements && elements.length > 0) {
          const index = elements[0].index;
          const item = props.items[index];
          emit('item-click', item);
        }
      },
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          callbacks: {
            afterBody: function(context) {
              const index = context[0].dataIndex;
              const item = props.items[index];
              const lines = [];
              if (props.showTotal) {
                lines.push(`Всего: ${item.total || 0}`);
              }
              if (item.avgRating) {
                lines.push(`Ср. оценка: ${item.avgRating.toFixed(1)}`);
              }
              return lines;
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
          beginAtZero: true
        }
      }
    }
  });
};
</script>

<template>
  <div class="w-full h-full">
    <canvas :id="canvasId"></canvas>
  </div>
</template>