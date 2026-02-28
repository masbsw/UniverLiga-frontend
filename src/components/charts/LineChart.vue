<script setup>
import { onMounted, onBeforeUnmount, watch } from "vue";
import Chart from "chart.js/auto";

const props = defineProps({
  points: {
    type: Array,
    required: true
  },
  metricName: {
    type: String,
    default: "Значение"
  }
});

let chartInstance = null;
let canvasId = `line-chart-${Math.random().toString(36).substr(2, 9)}`;

onMounted(() => {
  setTimeout(() => createChart(), 0);
});

onBeforeUnmount(() => {
  if (chartInstance) {
    chartInstance.destroy();
  }
});

watch(() => props.points, () => {
  if (chartInstance) {
    chartInstance.data.labels = props.points.map(p => p.x);
    chartInstance.data.datasets[0].data = props.points.map(p => p.y);
    chartInstance.update();
  }
}, { deep: true });

const createChart = () => {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  if (chartInstance) {
    chartInstance.destroy();
  }

  chartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels: props.points.map(p => p.x),
      datasets: [{
        label: props.metricName,
        data: props.points.map(p => p.y),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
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