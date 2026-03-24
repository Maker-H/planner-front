<script setup lang="ts">
defineProps<{
  count: number
  rows?: number
}>()

const palette = ['#B5D4F4', '#9FE1CB', '#D3D1C7', '#AFA9EC', '#85B7EB', '#F5C4B3', '#C0DD97', '#F4C0D1']
</script>

<template>
  <div class="grid">
    <div
      v-for="index in count"
      :key="index"
      class="grid__item"
      :style="{ background: palette[(index - 1) % palette.length] }"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.grid__item {
  aspect-ratio: 1 / 1;
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
