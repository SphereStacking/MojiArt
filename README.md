# MojiArt

[日本語](./README.ja.md)

A collection of tools for searching and copying kaomoji and ASCII art.

## Usage

### Web

https://moji-art.spherestacking.com/

### Raycast

[ASCII Art Search](https://github.com/raycast/extensions/tree/main/extensions/ascii-art-search) - Search and copy ASCII art directly from Raycast

## How to Add Kaomoji/ASCII Art

Simply add a Markdown file to the `arts/` directory via PR.

### File Format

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

### Categories

`happy`, `sad`, `angry`, `surprise`, `love`, `greeting`, `action`, `animal`, `engineer`, `decoration`, `other`

### Directories

- `arts/kaomoji/` - Kaomoji (single line)
- `arts/aa/` - ASCII Art (multi-line)

## Copyright Notice

Content in this project consists of community contributions and collected materials.
We respect copyright. If you are the original creator, please contact us via Issue.
We will accommodate your request, whether it's adding proper credit or removing the content.

## License

MIT
