<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const activeRoute = computed(() => route.path)
</script>

<template>
  <div class="shell">
    <header class="shell__header">
      <nav class="shell__nav">
        <RouterLink class="shell__link" :class="{ 'is-active': activeRoute === '/todo' }" to="/todo">
          Todo
        </RouterLink>
        <RouterLink
          class="shell__link"
          :class="{ 'is-active': activeRoute === '/gallery' }"
          to="/gallery"
        >
          Gallery
        </RouterLink>
      </nav>

      <nav class="shell__tools" aria-label="tools">
        <RouterLink
          class="tool tool--tags"
          :class="{ 'is-active': activeRoute === '/tags' }"
          to="/tags"
          aria-label="tag management"
        >
          <span class="tool__grid"></span>
        </RouterLink>
        <button class="tool tool--filter" type="button" aria-label="filter">
          <span class="tool__lines"></span>
        </button>
        <button class="tool tool--view" type="button" aria-label="view">
          <span class="tool__split"></span>
        </button>
      </nav>
    </header>

    <div class="shell__body">
      <aside class="shell__sidebar">
        <slot name="sidebar" />
      </aside>
      <main class="shell__content">
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.shell {
  width: min(1280px, 100%);
  min-height: 720px;
  margin: 0 auto;
  border-inline: 1px solid var(--line);
  background: var(--panel);
}

.shell__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 19px 20px 0 24px;
}

.shell__nav {
  display: flex;
  gap: 30px;
}

.shell__link {
  position: relative;
  display: inline-flex;
  padding-bottom: 22px;
  font-size: 15px;
  line-height: 18px;
  color: var(--text-light);
}

.shell__link.is-active {
  font-weight: 700;
  color: var(--text);
}

.shell__link.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  border-bottom: 2px solid var(--text);
}

.shell__tools {
  display: flex;
  gap: 12px;
}

.tool {
  width: 28px;
  height: 28px;
  border: 0.5px solid #d1d1d1;
  background: #fff;
  display: grid;
  place-items: center;
  padding: 0;
  cursor: pointer;
}

.tool span {
  display: block;
}

.tool.is-active {
  background: var(--text);
}

.tool__grid {
  width: 11px;
  height: 11px;
  border: 1px solid #888;
  box-shadow:
    4px 0 0 -3px #888,
    0 4px 0 -3px #888,
    4px 4px 0 -3px #888;
}

.tool__lines {
  width: 11px;
  height: 1.2px;
  background: #888;
  box-shadow: 0 4px 0 #888, 0 -4px 0 #888;
}

.tool__split {
  width: 12px;
  height: 10px;
  border: 1px solid #888;
  position: relative;
}

.tool__split::after {
  content: '';
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: 5px;
  border-left: 1px solid #888;
}

.tool.is-active .tool__grid,
.tool.is-active .tool__split {
  border-color: #fff;
  box-shadow:
    4px 0 0 -3px #fff,
    0 4px 0 -3px #fff,
    4px 4px 0 -3px #fff;
}

.tool.is-active .tool__lines {
  background: #fff;
  box-shadow: 0 4px 0 #fff, 0 -4px 0 #fff;
}

.tool.is-active .tool__split::after {
  border-left-color: #fff;
}

.shell__body {
  display: grid;
  grid-template-columns: 380px 1fr;
  border-top: 0.5px solid var(--line-soft);
  min-height: calc(720px - 62px);
}

.shell__sidebar {
  border-right: 1px solid var(--line);
  min-width: 0;
}

.shell__content {
  min-width: 0;
}

@media (max-width: 1080px) {
  .shell__body {
    grid-template-columns: 1fr;
  }

  .shell__sidebar {
    border-right: none;
    border-bottom: 1px solid var(--line);
  }
}
</style>
