<script setup lang="ts">
import { storeToRefs } from 'pinia'

import AppShell from '../components/AppShell.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import PriorityBadge from '../components/PriorityBadge.vue'
import TagChip from '../components/TagChip.vue'
import { useTodoStore } from '../stores/todo'

const todoStore = useTodoStore()
const { activeCategoryId, categories, filteredTodos, selectedTodo } = storeToRefs(todoStore)

function categoryLabel(categoryId: string) {
  return categories.value.find((item) => item.id === categoryId)?.label ?? categoryId
}
</script>

<template>
  <AppShell>
    <template #sidebar>
      <section class="sidebar">
        <div class="filters">
          <TagChip
            v-for="category in categories"
            :key="category.id"
            :active="activeCategoryId === category.id"
            :label="category.label"
            @click="todoStore.setCategory(category.id)"
          />
        </div>

        <div class="todo-list">
          <button
            v-for="todo in filteredTodos"
            :key="todo.id"
            class="todo-row"
            :class="{ 'is-selected': selectedTodo?.id === todo.id, 'is-completed': todo.completed }"
            type="button"
            @click="todoStore.selectTodo(todo.id)"
          >
            <div class="todo-row__accent" :data-priority="todo.priority"></div>

            <div v-if="todo.completed" class="todo-row__done">
              <div class="todo-row__check"></div>
            </div>

            <div class="todo-row__body">
              <div class="todo-row__title-line">
                <h3>{{ todo.title }}</h3>
                <PriorityBadge v-if="todo.priority !== 'none'" :level="todo.priority" />
              </div>

              <div class="todo-row__tags">
                <TagChip
                  v-for="categoryId in todo.categoryTagIds"
                  :key="categoryId"
                  compact
                  :label="categoryLabel(categoryId)"
                />
              </div>

              <div class="todo-row__meta">
                <span>{{ todo.dateLabel }}</span>
                <span v-if="todo.quoteCount" class="meta-stat">
                  <span class="meta-stat__bars"></span>
                  {{ todo.quoteCount }}
                </span>
                <span v-if="todo.photoCount" class="meta-stat">
                  <span class="meta-stat__photo"></span>
                  {{ todo.photoCount }}+
                </span>
              </div>

              <p>{{ todo.note }}</p>
            </div>
          </button>
        </div>
      </section>
    </template>

    <section v-if="selectedTodo" class="detail">
      <div class="detail__heading">
        <div class="detail__chips">
          <PriorityBadge v-if="selectedTodo.priority !== 'none'" :level="selectedTodo.priority" />
          <TagChip
            v-for="categoryId in selectedTodo.categoryTagIds"
            :key="categoryId"
            compact
            :label="categoryLabel(categoryId)"
          />
        </div>
        <button class="more-button" type="button" aria-label="more actions">...</button>
      </div>

      <div class="detail__meta">
        <div class="calendar-icon"></div>
        <span>{{ selectedTodo.id === 'jeju-trip' ? 'Mar 28 - 30, 2026' : selectedTodo.dateLabel }}</span>
        <span v-if="selectedTodo.syncStatus" class="sync-pill">
          {{ selectedTodo.syncStatus === 'synced' ? 'Synced' : selectedTodo.syncStatus }}
        </span>
      </div>

      <section class="section">
        <h4>MEMO</h4>
        <div class="memo-box">
          <p>Flight: Gimpo - Jeju 09:30</p>
          <p>Accommodation: Seogwipo pension</p>
          <p>Budget: approx 1.2M won</p>
          <p>Rent car at airport · Must visit: Hallasan, Udo island</p>
        </div>
      </section>

      <section class="section">
        <div class="section__header">
          <h4>QUOTE</h4>
          <button class="outline-button" type="button">Add</button>
        </div>

        <div class="quote-list">
          <article class="quote-card">
            <div class="quote-card__thumb"></div>
            <div>
              <p>The sunset at Seogwipo was the most beautiful thing we've seen together.</p>
              <span>Mar 28</span>
            </div>
          </article>
          <article class="quote-card">
            <div class="quote-card__thumb"></div>
            <div>
              <p>Udo peanut ice cream &gt; everything else. We need to come back just for this.</p>
              <span>Mar 29</span>
            </div>
          </article>
          <article class="quote-card">
            <div class="quote-card__thumb"></div>
            <div>
              <p>Hallasan was brutal but worth every step.</p>
              <span>Mar 30</span>
            </div>
          </article>
        </div>
      </section>

      <section class="section">
        <div class="section__header">
          <h4>PHOTO DIARY</h4>
          <button class="outline-button outline-button--wide" type="button">Add photo</button>
        </div>
        <PhotoGrid :count="8" />
      </section>
    </section>
  </AppShell>
</template>

<style scoped>
.sidebar {
  min-height: 100%;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 9px;
  padding: 18px 20px 17px;
  border-bottom: 0.5px solid var(--line-soft);
}

.todo-list {
  display: flex;
  flex-direction: column;
}

.todo-row {
  display: grid;
  grid-template-columns: 10px auto minmax(0, 1fr);
  gap: 14px;
  width: 100%;
  padding: 17px 19px 18px;
  border: 0;
  border-bottom: 0.5px solid var(--line-soft);
  background: #fff;
  text-align: left;
  cursor: pointer;
}

.todo-row.is-selected {
  background: var(--panel-soft);
}

.todo-row.is-completed h3,
.todo-row.is-completed p,
.todo-row.is-completed .todo-row__meta {
  color: var(--text-muted);
  text-decoration: line-through;
}

.todo-row__accent {
  width: 10px;
  height: 18px;
  margin-top: 2px;
  border: 1.5px solid #d1d1d1;
}

.todo-row__accent[data-priority='urgent'] {
  border-color: var(--priority-urgent);
}

.todo-row__accent[data-priority='normal'] {
  border-color: var(--priority-normal);
}

.todo-row__accent[data-priority='low'] {
  border-color: var(--priority-low);
}

.todo-row__done {
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.todo-row__check {
  width: 14px;
  height: 14px;
  margin-top: 1px;
  border-radius: 999px;
  background: #d1d1d1;
  position: relative;
}

.todo-row__check::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 2px;
  width: 5px;
  height: 8px;
  border-right: 1.5px solid #fff;
  border-bottom: 1.5px solid #fff;
  transform: rotate(40deg);
}

.todo-row__body {
  display: grid;
  gap: 9px;
  min-width: 0;
}

.todo-row__title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px 10px;
}

.todo-row__title-line h3 {
  margin: 0;
  font-size: 13px;
  line-height: 16px;
  font-weight: 400;
}

.todo-row__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.todo-row__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

.meta-stat {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.meta-stat__bars {
  width: 10px;
  height: 8px;
  background:
    linear-gradient(to right, #bfbfbf 0 2px, transparent 2px 3px, #bfbfbf 3px 5px, transparent 5px 6px, #bfbfbf 6px 8px);
}

.meta-stat__photo {
  width: 9px;
  height: 9px;
  border: 0.8px solid #bfbfbf;
  position: relative;
}

.meta-stat__photo::after {
  content: '';
  position: absolute;
  left: 1px;
  right: 1px;
  bottom: 1px;
  top: 4px;
  border-top: 0.8px solid #bfbfbf;
}

.todo-row p {
  margin: 0;
  color: #bbbbbb;
  font-size: 11px;
  line-height: 13px;
}

.detail {
  padding: 20px 32px 15px;
}

.detail__heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.detail__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.more-button {
  border: 0;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
  letter-spacing: 1px;
}

.detail__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 23px;
  padding-bottom: 17px;
  border-bottom: 0.5px solid var(--line-soft);
  font-size: 14px;
  line-height: 17px;
}

.calendar-icon {
  width: 13px;
  height: 13px;
  border: 1px solid var(--text-muted);
  position: relative;
}

.calendar-icon::before {
  content: '';
  position: absolute;
  left: -1px;
  right: -1px;
  top: 3px;
  border-top: 1px solid var(--text-muted);
}

.sync-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 56px;
  padding: 4px 10px;
  background: var(--chip-bg);
  color: var(--text-muted);
  font-size: 11px;
  line-height: 13px;
}

.section {
  margin-top: 29px;
}

.section h4 {
  margin: 0;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
  font-weight: 400;
}

.section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.memo-box {
  margin-top: 17px;
  padding: 17px 16px 18px;
  border: 0.5px solid var(--line);
  display: grid;
  gap: 13px;
}

.memo-box p,
.quote-card p {
  margin: 0;
  font-size: 14px;
  line-height: 17px;
}

.outline-button {
  min-width: 47px;
  padding: 8px 12px;
  border: 0.5px solid #d1d1d1;
  background: #fff;
  color: var(--text-muted);
  font-size: 11px;
  line-height: 13px;
}

.outline-button--wide {
  min-width: 76px;
}

.quote-list {
  display: grid;
  gap: 18px;
  margin-top: 18px;
}

.quote-card {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

.quote-card__thumb {
  width: 88px;
  aspect-ratio: 1 / 1;
  background: #d1d1d1;
}

.quote-card span {
  display: block;
  margin-top: 8px;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

@media (max-width: 1080px) {
  .detail {
    padding: 20px;
  }
}
</style>
