export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n

  // English translations
  i18n.mergeLocaleMessage('en', {
    common: {
      all: 'All',
      search: 'Search...',
      notFound: 'No arts found',
      artsFound: '{count} arts found',
    },
    type: {
      all: 'All',
      kaomoji: 'Kaomoji',
      aa: 'AA',
    },
    filter: {
      type: 'Type',
      category: 'Category',
    },
    pin: {
      title: 'Pinned',
      pin: 'Pin',
      unpin: 'Unpin',
      pinned: 'Pinned',
      unpinned: 'Unpinned',
    },
    action: {
      saveAsImage: 'Save as Image',
      saved: 'Saved',
      saveFailed: 'Failed to save',
      copied: 'Copied!',
      copyFailed: 'Failed to copy',
    },
  })

  // Japanese translations
  i18n.mergeLocaleMessage('ja', {
    common: {
      all: 'すべて',
      search: '検索...',
      notFound: '見つかりませんでした',
      artsFound: '{count} 件',
    },
    type: {
      all: 'すべて',
      kaomoji: '顔文字',
      aa: 'AA',
    },
    filter: {
      type: 'タイプ',
      category: 'カテゴリ',
    },
    pin: {
      title: 'ピン留め',
      pin: 'ピン留め',
      unpin: 'ピンを外す',
      pinned: 'ピン留めしました',
      unpinned: 'ピンを外しました',
    },
    action: {
      saveAsImage: '画像として保存',
      saved: '保存しました',
      saveFailed: '保存に失敗しました',
      copied: 'コピーしました',
      copyFailed: 'コピーに失敗しました',
    },
  })
})
