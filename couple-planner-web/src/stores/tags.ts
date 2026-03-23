import { ref } from 'vue'
import { defineStore } from 'pinia'

import type { CategoryTag, PriorityTag } from '../types/models'

const categories: CategoryTag[] = [
  { id: 'bucket', label: 'Bucket list', color: '#85B7EB', order: 1 },
  { id: 'house', label: 'House', color: '#97C459', order: 2 },
  { id: 'travel', label: 'Travel', color: '#5DCAA5', order: 3 },
  { id: 'finance', label: 'Finance', color: '#EF9F27', order: 4 },
]

const priorities: PriorityTag[] = [
  { id: 'urgent', label: 'Urgent', color: '#E24B4A', order: 1, rankLabel: 'Highest' },
  { id: 'normal', label: 'Normal', color: '#EAB308', order: 2, rankLabel: '' },
  { id: 'low', label: 'Low', color: '#3B82F6', order: 3, rankLabel: '' },
  { id: 'none', label: 'None', color: '#D1D1D1', order: 4, rankLabel: 'Lowest' },
]

export const useTagStore = defineStore('tags', () => {
  const categoryTags = ref(categories)
  const priorityTags = ref(priorities)

  return {
    categoryTags,
    priorityTags,
  }
})
