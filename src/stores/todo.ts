import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { CategoryTag, TodoItem } from '../types/models'

const categoryTags: CategoryTag[] = [
  { id: 'all', label: 'All', color: '#1A1A1A', order: 0 },
  { id: 'bucket', label: 'Bucket list', color: '#85B7EB', order: 1 },
  { id: 'house', label: 'House', color: '#97C459', order: 2 },
  { id: 'travel', label: 'Travel', color: '#5DCAA5', order: 3 },
  { id: 'finance', label: 'Finance', color: '#EF9F27', order: 4 },
]

const todos: TodoItem[] = [
  {
    id: 'jeju-trip',
    title: 'Jeju trip planning',
    categoryTagIds: ['travel', 'bucket'],
    priority: 'urgent',
    dateLabel: 'Mar 28',
    note: 'Flight: Gimpo - Jeju 09:30, Accommodation: Seogwipo pension, Budget: approx 1.2M won.',
    photoCount: 10,
    quoteCount: 3,
    syncStatus: 'synced',
    completed: false,
  },
  {
    id: 'air-purifier',
    title: 'Buy air purifier',
    categoryTagIds: ['house'],
    priority: 'normal',
    dateLabel: 'Apr 5',
    note: 'Samsung vs LG comparison, energy rating A+++',
    photoCount: 3,
    quoteCount: 0,
    budgetLabel: 'Approx 400K won',
    completed: false,
  },
  {
    id: 'cherry-blossoms',
    title: 'Watch cherry blossoms',
    categoryTagIds: ['bucket'],
    priority: 'low',
    dateLabel: 'Apr 12',
    note: 'Yeouido Hangang park, bring picnic mat',
    photoCount: 0,
    quoteCount: 0,
    completed: false,
  },
  {
    id: 'bathroom-shelf',
    title: 'Fix bathroom shelf',
    categoryTagIds: ['house'],
    priority: 'none',
    dateLabel: 'No date',
    note: 'Need a compact bracket and wall anchor set.',
    photoCount: 0,
    quoteCount: 0,
    completed: false,
  },
  {
    id: 'anniversary-dinner',
    title: 'Anniversary dinner reservation',
    categoryTagIds: ['bucket'],
    priority: 'none',
    dateLabel: 'Mar 15',
    note: 'Reservation completed and photos are archived.',
    photoCount: 5,
    quoteCount: 1,
    completed: true,
  },
]

export const useTodoStore = defineStore('todo', () => {
  const activeCategoryId = ref('all')
  const selectedTodoId = ref('jeju-trip')

  const categories = ref(categoryTags)
  const items = ref(todos)

  const filteredTodos = computed(() => {
    if (activeCategoryId.value === 'all') {
      return items.value
    }

    return items.value.filter((todo) => todo.categoryTagIds.includes(activeCategoryId.value))
  })

  const selectedTodo = computed(() => {
    return items.value.find((todo) => todo.id === selectedTodoId.value) ?? items.value[0]
  })

  function setCategory(categoryId: string) {
    activeCategoryId.value = categoryId
  }

  function selectTodo(todoId: string) {
    selectedTodoId.value = todoId
  }

  return {
    activeCategoryId,
    categories,
    filteredTodos,
    items,
    selectedTodo,
    selectedTodoId,
    selectTodo,
    setCategory,
  }
})
