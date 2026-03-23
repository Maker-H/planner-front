export type PriorityLevel = 'urgent' | 'normal' | 'low' | 'none'
export type SyncStatus = 'synced' | 'pending' | 'failed'

export interface TodoItem {
  id: string
  title: string
  categoryTagIds: string[]
  priority: PriorityLevel
  dateLabel: string
  note: string
  photoCount: number
  quoteCount: number
  budgetLabel?: string
  syncStatus?: SyncStatus
  completed: boolean
}

export interface PhotoItem {
  id: string
  albumId: string
  src: string
  alt: string
  takenAtLabel: string
}

export interface GalleryEntry {
  id: string
  photoId: string
  body: string
  dateLabel: string
}

export interface GalleryAlbum {
  id: string
  todoId: string
  title: string
  dateRangeLabel: string
  photoCount: number
  photos: PhotoItem[]
  entries: GalleryEntry[]
}

export interface CategoryTag {
  id: string
  label: string
  color: string
  order: number
}

export interface PriorityTag {
  id: PriorityLevel
  label: string
  color: string
  order: number
  rankLabel: string
}
