<script setup lang="ts">
import { storeToRefs } from 'pinia'

import AppShell from '../components/AppShell.vue'
import { useTagStore } from '../stores/tags'
import { useTodoStore } from '../stores/todo'

const tagStore = useTagStore()
const todoStore = useTodoStore()

const { categoryTags, priorityTags } = storeToRefs(tagStore)
const { items } = storeToRefs(todoStore)
</script>

<template>
  <AppShell>
    <template #sidebar>
      <section class="todo-context">
        <div v-for="todo in items.slice(0, 2)" :key="todo.id" class="todo-context__row">
          <div class="todo-context__accent" :data-priority="todo.priority"></div>
          <div>
            <h3>{{ todo.title }}</h3>
            <span>{{ todo.dateLabel }}</span>
          </div>
        </div>
      </section>
    </template>

    <section class="manager">
      <div class="manager__heading">
        <h2>Manage tags</h2>
        <button type="button">Done</button>
      </div>

      <div class="manager__grid">
        <section>
          <h4>Category tags</h4>
          <div class="tag-stack">
            <article v-for="tag in categoryTags" :key="tag.id" class="tag-card">
              <div class="tag-card__swatch" :style="{ background: tag.color }"></div>
              <span>{{ tag.label }}</span>
              <span class="tag-card__edit">Edit</span>
            </article>
            <button class="tag-card tag-card--dashed" type="button">Add category tag</button>
          </div>
        </section>

        <section>
          <h4>Priority tags</h4>
          <div class="tag-stack">
            <article v-for="tag in priorityTags" :key="tag.id" class="tag-card">
              <div class="tag-card__swatch" :style="{ background: tag.color }"></div>
              <span>{{ tag.label }}</span>
              <span class="tag-card__edit">Edit</span>
            </article>
            <button class="tag-card tag-card--dashed" type="button">Add priority tag</button>
          </div>

          <div class="sort-panel">
            <h4>Sort order (drag to reorder)</h4>
            <article v-for="tag in priorityTags" :key="`${tag.id}-order`" class="sort-row">
              <span class="sort-row__handle">:::</span>
              <span class="sort-row__index">{{ tag.order }}</span>
              <span class="sort-row__swatch" :style="{ background: tag.color }"></span>
              <span>{{ tag.label }}</span>
              <span class="sort-row__rank">{{ tag.rankLabel }}</span>
            </article>
          </div>
        </section>
      </div>
    </section>
  </AppShell>
</template>

<style scoped>
.todo-context {
  padding-top: 12px;
}

.todo-context__row {
  display: flex;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 0.5px solid var(--line-soft);
  opacity: 0.3;
}

.todo-context__accent {
  width: 10px;
  height: 18px;
  margin-top: 2px;
  border: 1.5px solid #d1d1d1;
}

.todo-context__accent[data-priority='urgent'] {
  border-color: var(--priority-urgent);
}

.todo-context__accent[data-priority='normal'] {
  border-color: var(--priority-normal);
}

.todo-context h3 {
  margin: 0;
  font-size: 13px;
  line-height: 16px;
  font-weight: 400;
}

.todo-context span {
  display: block;
  margin-top: 10px;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

.manager {
  padding: 20px 32px 24px;
}

.manager__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.manager__heading h2 {
  margin: 0;
  font-size: 16px;
  line-height: 19px;
  font-weight: 400;
}

.manager__heading button {
  border: 0;
  background: transparent;
  color: var(--priority-low);
  font-size: 13px;
  line-height: 16px;
  cursor: pointer;
}

.manager__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 44px;
  margin-top: 28px;
}

.manager h4 {
  margin: 0 0 16px;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
  font-weight: 400;
}

.tag-stack {
  display: grid;
  gap: 12px;
}

.tag-card {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 44px;
  padding: 12px 18px;
  border: 0.5px solid var(--line);
  background: #fff;
  color: var(--text);
  font-size: 13px;
  line-height: 16px;
  text-align: left;
}

.tag-card__swatch {
  width: 12px;
  height: 12px;
}

.tag-card__edit {
  margin-left: auto;
  color: var(--text-light);
  font-size: 12px;
}

.tag-card--dashed {
  justify-content: center;
  border-style: dashed;
  color: var(--text-light);
  cursor: pointer;
}

.sort-panel {
  margin-top: 28px;
}

.sort-row {
  display: grid;
  grid-template-columns: 18px 24px 12px minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  min-height: 44px;
  padding: 12px 18px;
  border: 0.5px solid var(--line);
  font-size: 13px;
  line-height: 16px;
}

.sort-row + .sort-row {
  margin-top: 12px;
}

.sort-row__handle {
  color: #bfbfbf;
  letter-spacing: -1px;
}

.sort-row__swatch {
  width: 10px;
  height: 10px;
}

.sort-row__rank {
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

@media (max-width: 1080px) {
  .manager {
    padding: 20px;
  }

  .manager__grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
