<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import AppShell from '../components/AppShell.vue'
import PhotoGrid from '../components/PhotoGrid.vue'
import { useGalleryStore } from '../stores/gallery'

const galleryStore = useGalleryStore()
const { allPhotos, items, selectedAlbum, viewMode } = storeToRefs(galleryStore)

const visibleCount = computed(() =>
  viewMode.value === 'all' ? allPhotos.value.length : selectedAlbum.value?.photos.length ?? 0,
)
</script>

<template>
  <AppShell>
    <template #sidebar>
      <section class="sidebar">
        <div class="gallery-toggle">
          <button
            class="mode-button"
            :class="{ 'is-active': viewMode === 'todo' }"
            type="button"
            @click="galleryStore.setViewMode('todo')"
          >
            By todo
          </button>
          <button
            class="mode-button"
            :class="{ 'is-active': viewMode === 'all' }"
            type="button"
            @click="galleryStore.setViewMode('all')"
          >
            All photos
          </button>
        </div>

        <div class="album-list">
          <button
            v-for="album in items"
            :key="album.id"
            class="album-row"
            :class="{ 'is-selected': selectedAlbum?.id === album.id }"
            type="button"
            @click="galleryStore.selectAlbum(album.id)"
          >
            <div class="album-row__thumb" :style="{ background: album.photos[0] ? '#B5D4F4' : '#D1D1D1' }"></div>
            <div>
              <h3>{{ album.title }}</h3>
              <p>{{ album.dateRangeLabel }}</p>
            </div>
          </button>
        </div>
      </section>
    </template>

    <section v-if="selectedAlbum" class="detail">
      <h2>{{ selectedAlbum.title }}</h2>

      <div v-if="viewMode === 'todo'" class="entry-list">
        <article v-for="entry in selectedAlbum.entries" :key="entry.id" class="entry">
          <div class="entry__thumb"></div>
          <div>
            <p>{{ entry.body }}</p>
            <span>{{ entry.dateLabel }}</span>
          </div>
        </article>
      </div>

      <section class="photo-section">
        <PhotoGrid :count="visibleCount" />
      </section>

      <p class="scroll-hint">Scroll for more photos</p>
    </section>
  </AppShell>
</template>

<style scoped>
.sidebar {
  min-height: 100%;
}

.gallery-toggle {
  display: flex;
  gap: 34px;
  padding: 18px 20px 0;
  border-bottom: 0.5px solid var(--line-soft);
}

.mode-button {
  position: relative;
  border: 0;
  background: transparent;
  padding: 0 0 17px;
  color: var(--text-light);
  font-size: 12px;
  line-height: 15px;
  cursor: pointer;
}

.mode-button.is-active {
  color: var(--text);
}

.mode-button.is-active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -0.5px;
  border-bottom: 2px solid var(--text);
}

.album-list {
  display: flex;
  flex-direction: column;
}

.album-row {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 18px;
  width: 100%;
  padding: 17px 20px 18px;
  border: 0;
  border-bottom: 0.5px solid var(--line-soft);
  background: #fff;
  text-align: left;
  cursor: pointer;
}

.album-row.is-selected {
  background: var(--panel-soft);
}

.album-row__thumb {
  width: 24px;
  height: 24px;
}

.album-row h3 {
  margin: 0;
  font-size: 13px;
  line-height: 16px;
  font-weight: 400;
}

.album-row p {
  margin: 10px 0 0;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

.detail {
  padding: 20px 32px 12px;
}

.detail h2 {
  margin: 0;
  font-size: 16px;
  line-height: 19px;
  font-weight: 400;
}

.entry-list {
  display: grid;
  gap: 18px;
  margin-top: 22px;
}

.entry {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}

.entry__thumb {
  width: 88px;
  aspect-ratio: 1 / 1;
  background: #d1d1d1;
}

.entry p {
  margin: 0;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 16px;
  font-style: italic;
}

.entry span {
  display: block;
  margin-top: 8px;
  color: var(--text-light);
  font-size: 11px;
  line-height: 13px;
}

.photo-section {
  margin-top: 24px;
}

.scroll-hint {
  margin: 16px 0 0;
  color: var(--text-light);
  font-size: 12px;
  line-height: 15px;
  text-align: center;
}

@media (max-width: 1080px) {
  .detail {
    padding: 20px;
  }
}
</style>
