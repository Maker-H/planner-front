<script setup lang="ts">
defineProps<{
  label: string
  active?: boolean
  compact?: boolean
}>()
</script>

<template>
  <button class="chip" :class="{ 'is-active': active, 'is-compact': compact }" type="button">
    {{ label }}
  </button>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  border: 0.5px solid var(--line);
  background: #fff;
  color: var(--text-muted);
  font-size: 11px;
  line-height: 13px;
  text-align: center;
  cursor: pointer;
}

.chip.is-active {
  background: var(--text);
  border-color: var(--text);
  color: #fff;
}

.chip.is-compact {
  padding: 4px 10px;
  background: var(--chip-bg);
  border-color: transparent;
  font-size: 10px;
  line-height: 12px;
}
</style>
