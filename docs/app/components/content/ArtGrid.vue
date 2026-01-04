<script setup lang="ts">
interface Props {
  type?: 'kaomoji' | 'aa' | 'all'
  category?: string
}

const props = withDefaults(defineProps<Props>(), {
  type: 'all',
  category: undefined
})

const { t } = useI18n()
const { pinnedIds } = usePinnedArts()

interface Art {
  id: string
  text: string
  name: {
    ja: string
    en: string
  }
  keywords: string[]
  category: string
}

// Extract text from minimark body
function extractTextFromBody(body: any): string {
  if (!body?.value) return ''

  const extractText = (nodes: any[]): string => {
    return nodes.map((node: any) => {
      if (typeof node === 'string') return node
      if (Array.isArray(node)) {
        const [tag, attrs, ...children] = node
        if (tag === 'br') return ''
        // For pre/code blocks, use the code attribute which preserves whitespace
        if (tag === 'pre' && attrs?.code) {
          return attrs.code
        }
        return extractText(children)
      }
      return ''
    }).join('')
  }

  return extractText(body.value).trim()
}

const search = ref('')
const selectedCategory = ref<string>(props.category || '')
const selectedType = ref<'all' | 'kaomoji' | 'aa'>(props.type || 'all')

// Fetch kaomoji arts
const { data: kaomojiArts } = await useAsyncData('kaomoji-arts', () =>
  queryCollection('kaomoji').all()
)

// Fetch aa arts
const { data: aaArts } = await useAsyncData('aa-arts', () =>
  queryCollection('aa').all()
)

// Type filter options
const typeOptions = computed(() => [
  { value: 'all', label: t('type.all') },
  { value: 'kaomoji', label: t('type.kaomoji') },
  { value: 'aa', label: t('type.aa') }
])

// Combine arts based on type
const allArts = computed(() => {
  const arts: Art[] = []
  const type = selectedType.value

  if (type === 'all' || type === 'kaomoji') {
    if (kaomojiArts.value) {
      arts.push(...kaomojiArts.value.map(e => ({
        ...e,
        id: `kaomoji-${e.id}`,
        text: extractTextFromBody(e.body)
      } as Art)))
    }
  }

  if (type === 'all' || type === 'aa') {
    if (aaArts.value) {
      arts.push(...aaArts.value.map(e => ({
        ...e,
        id: `aa-${e.id}`,
        text: extractTextFromBody(e.body)
      } as Art)))
    }
  }

  return arts
})

// Get unique categories
const categories = computed(() => {
  const cats = new Set<string>()
  allArts.value.forEach((art) => {
    if (art.category) cats.add(art.category)
  })
  return Array.from(cats).sort()
})

// Filter arts
const filteredArts = computed(() => {
  let arts = allArts.value

  // Filter by category (skip if 'All' or empty)
  const isAll = !selectedCategory.value || selectedCategory.value === t('common.all')
  if (!isAll) {
    arts = arts.filter(e => e.category === selectedCategory.value)
  }

  // Filter by search
  if (search.value) {
    const query = search.value.toLowerCase()
    arts = arts.filter((e) => {
      return (
        e.text.toLowerCase().includes(query)
        || e.name.ja.toLowerCase().includes(query)
        || e.name.en.toLowerCase().includes(query)
        || e.keywords.some(k => k.toLowerCase().includes(query))
      )
    })
  }

  return arts
})

const categoryOptions = computed(() => [
  t('common.all'),
  ...categories.value
])

// Pinned arts (from all arts, not filtered)
const pinnedArts = computed(() => {
  return allArts.value.filter(art => pinnedIds.value.has(art.id))
})

// Group filtered arts by category
const artsByCategory = computed(() => {
  const grouped = new Map<string, Art[]>()

  for (const art of filteredArts.value) {
    const category = art.category || 'other'
    if (!grouped.has(category)) {
      grouped.set(category, [])
    }
    grouped.get(category)!.push(art)
  }

  // Sort categories alphabetically
  return Array.from(grouped.entries()).sort((a, b) => a[0].localeCompare(b[0]))
})
</script>

<template>
  <UContainer class="space-y-6">
    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-4">
      <UInput
        v-model="search"
        icon="i-lucide-search"
        :placeholder="t('common.search')"
        class="flex-1"
      />
      <USelect
        v-model="selectedType"
        :items="typeOptions"
        value-key="value"
        label-key="label"
        :placeholder="t('filter.type')"
        class="w-full sm:w-32"
      />
      <USelect
        v-model="selectedCategory"
        :items="categoryOptions"
        :placeholder="t('filter.category')"
        class="w-full sm:w-48"
      />
    </div>

    <!-- Pinned Section -->
    <div v-if="pinnedArts.length > 0" class="space-y-4">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-pin" class="w-5 h-5 text-primary-500" />
        <h2 class="text-lg font-semibold">{{ t('pin.title') }}</h2>
        <UBadge color="primary" variant="subtle" size="xs">
          {{ pinnedArts.length }}
        </UBadge>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
        <ArtCard
          v-for="art in pinnedArts"
          :key="`pinned-${art.id}`"
          :id="art.id"
          :text="art.text"
          :name="art.name"
          :category="art.category"
          :keywords="art.keywords"
        />
      </div>
      <USeparator />
    </div>

    <!-- Stats -->
    <div class="text-sm text-gray-500">
      {{ t('common.artsFound', { count: filteredArts.length }) }}
    </div>

    <!-- Category Sections -->
    <div
      v-for="[category, arts] in artsByCategory"
      :key="category"
      class="space-y-4"
    >
      <div class="flex items-center gap-2">
        <h2 class="text-lg font-semibold capitalize">{{ category }}</h2>
        <UBadge color="neutral" variant="subtle" size="xs">
          {{ arts.length }}
        </UBadge>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
        <ArtCard
          v-for="art in arts"
          :key="art.id"
          :id="art.id"
          :text="art.text"
          :name="art.name"
          :category="art.category"
          :keywords="art.keywords"
        />
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="filteredArts.length === 0"
      class="text-center py-12 text-gray-500"
    >
      <UIcon name="i-lucide-search-x" class="w-12 h-12 mx-auto mb-4" />
      <p>{{ t('common.notFound') }}</p>
    </div>
  </UContainer>
</template>
