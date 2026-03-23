import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { GalleryAlbum } from '../types/models'

const albums: GalleryAlbum[] = [
  {
    id: 'album-jeju',
    todoId: 'jeju-trip',
    title: 'Jeju trip planning',
    dateRangeLabel: 'Mar 28 - 30 · 10 photos',
    photoCount: 10,
    entries: [
      {
        id: 'entry-1',
        photoId: 'photo-1',
        body: "The sunset at Seogwipo was the most beautiful thing we've seen together.",
        dateLabel: 'Mar 28',
      },
      {
        id: 'entry-2',
        photoId: 'photo-2',
        body: 'Udo peanut ice cream > everything else. We need to come back just for this.',
        dateLabel: 'Mar 29',
      },
      {
        id: 'entry-3',
        photoId: 'photo-3',
        body: 'Hallasan was brutal but worth every step.',
        dateLabel: 'Mar 30',
      },
    ],
    photos: Array.from({ length: 10 }, (_, index) => ({
      id: `photo-${index + 1}`,
      albumId: 'album-jeju',
      src: '',
      alt: `Jeju memory ${index + 1}`,
      takenAtLabel: index < 4 ? 'Mar 28' : index < 7 ? 'Mar 29' : 'Mar 30',
    })),
  },
  {
    id: 'album-anniversary',
    todoId: 'anniversary-dinner',
    title: 'Anniversary dinner',
    dateRangeLabel: 'Mar 15 · 5 photos',
    photoCount: 5,
    entries: [],
    photos: Array.from({ length: 5 }, (_, index) => ({
      id: `anniversary-${index + 1}`,
      albumId: 'album-anniversary',
      src: '',
      alt: `Anniversary memory ${index + 1}`,
      takenAtLabel: 'Mar 15',
    })),
  },
  {
    id: 'album-purifier',
    todoId: 'air-purifier',
    title: 'Buy air purifier',
    dateRangeLabel: 'Feb 20 · 3 photos',
    photoCount: 3,
    entries: [],
    photos: Array.from({ length: 3 }, (_, index) => ({
      id: `purifier-${index + 1}`,
      albumId: 'album-purifier',
      src: '',
      alt: `Air purifier reference ${index + 1}`,
      takenAtLabel: 'Feb 20',
    })),
  },
  {
    id: 'album-cooking',
    todoId: 'bathroom-shelf',
    title: 'Weekend cooking',
    dateRangeLabel: 'Feb 8 · 2 photos',
    photoCount: 2,
    entries: [],
    photos: Array.from({ length: 2 }, (_, index) => ({
      id: `cooking-${index + 1}`,
      albumId: 'album-cooking',
      src: '',
      alt: `Weekend cooking ${index + 1}`,
      takenAtLabel: 'Feb 8',
    })),
  },
]

export const useGalleryStore = defineStore('gallery', () => {
  const viewMode = ref<'todo' | 'all'>('todo')
  const selectedAlbumId = ref('album-jeju')
  const items = ref(albums)

  const selectedAlbum = computed(() => {
    return items.value.find((album) => album.id === selectedAlbumId.value) ?? items.value[0]
  })

  const allPhotos = computed(() => items.value.flatMap((album) => album.photos))

  function setViewMode(mode: 'todo' | 'all') {
    viewMode.value = mode
  }

  function selectAlbum(albumId: string) {
    selectedAlbumId.value = albumId
  }

  return {
    allPhotos,
    items,
    selectedAlbum,
    selectedAlbumId,
    selectAlbum,
    setViewMode,
    viewMode,
  }
})
