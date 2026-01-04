# MojiArt

[日本語](./README.ja.md)

A collection of tools for searching and copying kaomoji and ASCII art.

## Usage

### Web

https://moji-art.spherestacking.com/

### Raycast

ASCII Art Search extension (coming soon)

## How to Add Kaomoji/ASCII Art

Simply add a YAML file to the `arts/` directory via PR.

### File Format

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

### Categories

`happy`, `sad`, `angry`, `surprise`, `love`, `greeting`, `action`, `animal`, `engineer`, `decoration`, `other`

### Directories

- `arts/kaomoji/` - Kaomoji (single line)
- `arts/aa/` - ASCII Art (multi-line)

## License

MIT
