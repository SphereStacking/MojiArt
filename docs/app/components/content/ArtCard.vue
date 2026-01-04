<script setup lang="ts">
import { toPng } from 'html-to-image'

interface Props {
  id: string
  text: string
  name: {
    ja: string
    en: string
  }
  category: string
  keywords?: string[]
}

const props = defineProps<Props>()
const toast = useToast()
const copied = ref(false)
const { locale, t } = useI18n()
const { isPinned, togglePin } = usePinnedArts()

const cardRef = ref<HTMLElement | null>(null)
const artRef = ref<HTMLElement | null>(null)

// Context menu items
const contextMenuItems = computed(() => [
  [
    {
      label: isPinned(props.id) ? t('pin.unpin') : t('pin.pin'),
      icon: isPinned(props.id) ? 'i-lucide-pin-off' : 'i-lucide-pin',
      onSelect: handleTogglePin,
    },
    {
      label: t('action.saveAsImage'),
      icon: 'i-lucide-image',
      onSelect: saveAsImage,
    },
  ],
])

// Calculate visual width (East Asian chars = 2, others = 1)
function getVisualWidth(text: string): number {
  let width = 0
  for (const char of text) {
    const code = char.codePointAt(0) || 0
    if (
      (code >= 0x1100 && code <= 0x115f)
      || code === 0x2329 || code === 0x232a
      || (code >= 0x2e80 && code <= 0xa4cf && code !== 0x303f)
      || (code >= 0xac00 && code <= 0xd7a3)
      || (code >= 0xf900 && code <= 0xfaff)
      || (code >= 0xfe10 && code <= 0xfe6f)
      || (code >= 0xff00 && code <= 0xff60)
      || (code >= 0xffe0 && code <= 0xffe6)
    ) {
      width += 2
    } else {
      width += 1
    }
  }
  return width
}

// Check if it's a short single-line text (kaomoji) vs multi-line ASCII art
const isShortText = computed(() => {
  const lines = props.text.split('\n')
  if (lines.length > 1) return false
  // Use visual width to determine if it's short enough for large display
  const visualWidth = getVisualWidth(props.text)
  return visualWidth <= 16
})

const displayName = computed(() => {
  return locale.value === 'ja' ? props.name.ja : props.name.en
})

// Calculate optimal font size based on text dimensions
const fontSize = computed(() => {
  if (isShortText.value) return 24 // Large font for kaomoji

  const lines = props.text.split('\n')
  const lineCount = lines.length
  const maxWidth = Math.max(...lines.map(line => getVisualWidth(line)))

  // Card content area is approximately 180px wide x 100px tall
  const containerWidth = 180
  const containerHeight = 100

  // Each character at 1px font is about 0.6px wide in monospace
  const charWidthRatio = 0.6
  const lineHeightRatio = 1.2

  // Calculate font size based on width and height constraints
  const fontSizeByWidth = containerWidth / (maxWidth * charWidthRatio)
  const fontSizeByHeight = containerHeight / (lineCount * lineHeightRatio)

  // Use the smaller of the two, capped at 11px max
  return Math.min(fontSizeByWidth, fontSizeByHeight, 11)
})

async function copyToClipboard() {
  try {
    await navigator.clipboard.writeText(props.text)
    copied.value = true
    toast.add({
      title: t('action.copied'),
      description: displayName.value,
      icon: 'i-lucide-check',
      color: 'success'
    })
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    toast.add({
      title: t('action.copyFailed'),
      icon: 'i-lucide-x',
      color: 'error'
    })
  }
}

async function saveAsImage() {
  if (!artRef.value) return

  try {
    const dataUrl = await toPng(artRef.value, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
      style: {
        padding: '16px',
      },
    })

    const link = document.createElement('a')
    link.download = `${displayName.value}.png`
    link.href = dataUrl
    link.click()

    toast.add({
      title: t('action.saved'),
      description: `${displayName.value}.png`,
      icon: 'i-lucide-check',
      color: 'success',
    })
  } catch {
    toast.add({
      title: t('action.saveFailed'),
      icon: 'i-lucide-x',
      color: 'error',
    })
  }
}

function handleTogglePin() {
  const nowPinned = togglePin(props.id)
  toast.add({
    title: nowPinned ? t('pin.pinned') : t('pin.unpinned'),
    description: displayName.value,
    icon: nowPinned ? 'i-lucide-pin' : 'i-lucide-pin-off',
    color: 'success',
  })
}
</script>

<template>
  <UContextMenu :items="contextMenuItems">
    <div
      ref="cardRef"
      class="group relative cursor-pointer h-full"
      @click.stop="copyToClipboard"
    >
      <UCard
        class="h-full transition-all group-hover:ring-2 group-hover:ring-primary-500"
        :ui="{ body: 'h-full' }"
      >
        <!-- Pin indicator -->
        <div
          v-if="isPinned(id)"
          class="absolute top-2 right-2 z-10"
        >
          <UIcon
            name="i-lucide-pin"
            class="w-4 h-4 text-primary-500"
          />
        </div>

        <div class="flex flex-col justify-between h-full gap-2">
          <div
            ref="artRef"
            class="flex-1 flex items-center justify-center min-h-[120px]"
          >
            <!-- Short text (kaomoji) - large centered display -->
            <span
              v-if="isShortText"
              class="font-mono whitespace-nowrap"
              :style="{ fontSize: `${fontSize}px` }"
            >{{ text }}</span>
            <!-- Multi-line ASCII art - use pre for proper alignment -->
            <pre
              v-else
              class="font-mono leading-tight whitespace-pre m-0 p-0"
              :style="{ fontSize: `${fontSize}px` }"
            >{{ text }}</pre>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
            <div class="flex flex-col">
              <span class="text-sm font-medium text-gray-900 dark:text-white">{{ displayName }}</span>
            </div>
            <UBadge color="neutral" variant="subtle" size="xs">
              {{ category }}
            </UBadge>
          </div>
        </div>
      </UCard>
      <div
        class="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      >
        <UIcon
          :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
          class="w-8 h-8 text-white"
        />
      </div>
    </div>
  </UContextMenu>
</template>
