<script setup lang="ts">
import { computed } from 'vue'

import type { PriorityLevel } from '../types/models'

const props = defineProps<{
  level: PriorityLevel
}>()

const config = computed(() => {
  switch (props.level) {
    case 'urgent':
      return { label: 'Urgent', color: '#E24B4A', bg: '#FECACA' }
    case 'normal':
      return { label: 'Normal', color: '#EAB308', bg: '#FDE68A' }
    case 'low':
      return { label: 'Low', color: '#3B82F6', bg: '#BFDBFE' }
    default:
      return { label: 'None', color: '#AAAAAA', bg: '#EFEFEF' }
  }
})
</script>

<template>
  <span class="badge" :style="{ color: config.color, borderColor: config.bg }">
    {{ config.label }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  padding: 4px 9px;
  border: 0.5px solid;
  font-size: 9px;
  line-height: 11px;
}
</style>
