<script setup>
import HorizontalProgressBar from "../charts/HorizontalProgressBar.vue";

defineProps({
  items: {
    type: Array,
    required: true
  },
  type: {
    type: String,
    required: true
  }
});
</script>

<template>
  <HorizontalProgressBar 
    :items="items" 
    :type="type" 
  />
</template>