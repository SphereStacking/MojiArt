# MojiArt

[English](./README.md)

顔文字とアスキーアートを検索・コピーできるツール集です。

## 使い方

### Web

https://moji-art.spherestacking.com/

### Raycast

[ASCII Art Search](https://github.com/raycast/extensions/tree/main/extensions/ascii-art-search) - Raycast からアスキーアートを検索・コピー

## 顔文字・アスキーアートの追加方法

PRで `arts/` ディレクトリにMarkdownファイルを追加するだけで、顔文字を追加できます。

### ファイル形式

````md
---
name:
  ja: にっこり
  en: Smile
keywords:
  - smile
  - happy
  - 笑顔
category: happy
---
```text
(^_^)
```
````

### カテゴリ

`happy`, `sad`, `angry`, `surprise`, `love`, `greeting`, `action`, `animal`, `engineer`, `decoration`, `other`

### ディレクトリ

- `arts/kaomoji/` - 顔文字（1行）
- `arts/aa/` - アスキーアート（複数行）

## 著作権について

本プロジェクトのコンテンツは、コミュニティからの投稿および収集した資料で構成されています。
著作権を尊重しており、原作者の方はIssueまたはお問い合わせよりご連絡ください。
クレジットの明記や掲載の取り下げなど、ご希望に応じて対応いたします。

## ライセンス

MIT
