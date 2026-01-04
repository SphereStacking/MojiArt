const STORAGE_KEY = 'pinned-arts'

export function usePinnedArts() {
  const pinnedIds = useState<Set<string>>('pinned-arts', () => new Set())

  // Load from localStorage on client
  if (import.meta.client) {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const ids = JSON.parse(stored) as string[]
        pinnedIds.value = new Set(ids)
      } catch {
        // Ignore parse errors
      }
    }
  }

  function save() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...pinnedIds.value]))
    }
  }

  function isPinned(id: string): boolean {
    return pinnedIds.value.has(id)
  }

  function togglePin(id: string): boolean {
    if (pinnedIds.value.has(id)) {
      pinnedIds.value.delete(id)
    } else {
      pinnedIds.value.add(id)
    }
    // Trigger reactivity
    pinnedIds.value = new Set(pinnedIds.value)
    save()
    return pinnedIds.value.has(id)
  }

  function addPin(id: string) {
    pinnedIds.value.add(id)
    pinnedIds.value = new Set(pinnedIds.value)
    save()
  }

  function removePin(id: string) {
    pinnedIds.value.delete(id)
    pinnedIds.value = new Set(pinnedIds.value)
    save()
  }

  return {
    pinnedIds: readonly(pinnedIds),
    isPinned,
    togglePin,
    addPin,
    removePin,
  }
}
