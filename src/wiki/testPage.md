This page shows everything you can write in a wiki page. Each part first shows what you type, then what it looks like. The big title at the top comes from `displayName` in `pages.ts`, so start your own headings with `##`.

## Headings

```md
## Section
### Smaller section
```

### Smaller section

It looks like the line above this one.

## Text

```md
A normal paragraph. Leave an empty line to start a new one.

**Bold** for rule terms, *italic* for flavor text,
~~crossed out~~ for old rules, `1d20 + 1d4` for rolls.
```

A normal paragraph. Leave an empty line to start a new one.

**Bold** for rule terms, *italic* for flavor text, ~~crossed out~~ for old rules, `1d20 + 1d4` for rolls.

## Lists

```md
- Parry
- Dodge
  - Indent with two spaces for a sub-item

1. Roll 1d20
2. Add your die
3. Compare with the defense
```

- Parry
- Dodge
  - Indent with two spaces for a sub-item

1. Roll 1d20
2. Add your die
3. Compare with the defense

## Table

```md
| Level | Die |
| --- | --- |
| +1 | 1d4 |
| +2 | 1d6 |
| +3 | 1d8 |
```

| Level | Die |
| --- | --- |
| +1 | 1d4 |
| +2 | 1d6 |
| +3 | 1d8 |

Columns can be aligned with colons: `:---` left, `:---:` center, `---:` right.

| Left | Center | Right |
| :--- | :---: | ---: |
| BOD | +2 | 1d6 |
| DEX | +1 | 1d4 |

## Example box

```md
> **Example:** You roar at a guard and roll 1d20 + your BOD value.
```

> **Example:** You roar at a guard and roll 1d20 + your BOD value.

A box can hold several paragraphs and lists. Put a `>` in front of every line, also the empty ones.

> **Note:** Once per round you can use a reaction.
>
> - Parry
> - Dodge

## Columns

Every paragraph between the two comments starts a new column. The comments themselves stay invisible. This also works inside a box, with a `>` in front of every line.

```md
<!-- columns -->

**Passive**:
- Parry

**Active**:
- Dodge

<!-- /columns -->
```

<!-- columns -->

**Passive**:
- Parry

**Active**:
- Dodge

<!-- /columns -->

## Cards

Every heading between the two comments starts a new card. An image always moves to the top of its card.

```md
<!-- cards -->

### With image

![Short description](/favicon.svg)

A short text.

### Without image

A short text.

<!-- /cards -->
```

<!-- cards -->

### With image

![Short description](/favicon.svg)

A short text.

### Without image

A short text.

<!-- /cards -->

## Checklist

```md
- [x] Written
- [ ] Still open
```

- [x] Written
- [ ] Still open

## Links

```md
[A website](https://commonmark.org/help/)
[Another wiki page](#combatActions)
```

[A website](https://commonmark.org/help/) works already. Links to other wiki pages, such as [Combat Actions](#combatActions), do not open the page yet.

## Image

Put the file into the `public` folder, then use its name with a `/` in front.

```md
![Short description](/favicon.svg)
```

![The app icon](/favicon.svg)

## Divider

```md
---
```

---

That is everything.
