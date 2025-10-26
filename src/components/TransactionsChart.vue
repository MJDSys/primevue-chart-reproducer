<script setup lang="ts">
import { ref } from "vue";
import Chart from "primevue/chart";

const chartData = ref({
  labels: ["A", "B"],
  datasets: [
    {
      label: "Data",
      data: [1, 2],
    },
  ],
});
</script>

<template>
  <Chart type="line" :data="chartData" />
</template>
