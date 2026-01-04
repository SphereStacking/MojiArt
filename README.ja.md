# MojiArt

[English](./README.md)

顔文字とアスキーアートを検索・コピーできるツール集です。

## 使い方

### Web

https://moji-art.spherestacking.com/

### Raycast

ASCII Art Search 拡張（公開準備中）

## 顔文字・アスキーアートの追加方法

PRで `arts/` ディレクトリにYAMLファイルを追加するだけで、顔文字を追加できます。

### ファイル形式

```yaml
text: (^_^)
name:
  ja: にっこり
  en: Smile
keywords:
  - smile
  - happy
  - 笑顔
category: happy
```

### カテゴリ

`happy`, `sad`, `angry`, `surprise`, `love`, `greeting`, `action`, `animal`, `engineer`, `decoration`, `other`

### ディレクトリ

- `arts/kaomoji/` - 顔文字（1行）
- `arts/aa/` - アスキーアート（複数行）

## ライセンス

MIT
