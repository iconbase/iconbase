# Composition expressions — one piece of text says how an icon comes out

Icons can be composed, and a composed icon can be composed again. This page is about **how to
write one**.

A single **expression** says how a composed icon comes out, and the URL is the expression:

```
https://x-cmd.com/iconbase/draw/infra:server^2
```

**The id of a composed icon is that expression** — `infra:server^2` is not just an address, it is
the name of the icon: it works as the base of another composition, it fits in `ids=`, it goes
anywhere a key goes.

```
infra:server^2                        a badge on the upper right
infra:server_2                        a badge on the lower right
infra:server^^2                       a badge on the upper left
infra:server__2                       a badge on the lower left
frame:whiteboard-teacher{Hello}        text inside a frame
(frame:whiteboard-teacher)[infra:api]  an icon inside a frame
infra:server--aws:ec2                 two icons side by side
infra:server||{prod}                  one icon above a piece of text
tri:(dev:architecture)(infra:server)(common:lock)   three as a triangle
square:(infra:server)(infra:api)(infra:disk)(infra:db)  four as a square
```

Composition is computed **locally** — no server call, and the website does not have to be up.

## The notation

| Notation | Meaning |
| --- | --- |
| `category:concept` | An icon id (one of the library's) |
| `( … )` | Grouping |
| `[ … ]` | Put inside — the right side is **looked up as an icon first**, and is text if there is no such icon |
| `{ … }` | **Forced text** — whatever is inside is text, it is never looked up as an icon |
| `@id` | **Forced icon** |
| `#(style)` | **Style** — this icon in that palette |
| `^` `^^` `_` `__` | A badge: upper right / upper left / lower right / lower left |
| `--` `\|\|` | Layout: side by side / stacked |
| `tri:(…)(…)(…)` | **Box**: three shapes as a triangle (one on top, two below) |
| `square:(…)(…)(…)(…)` | **Box**: four shapes as a square (two by two) |

Text is not limited to English — `{你好}` and `{производство}` work just as well.

## The general rule: a leaf is forced text, or looked up as an icon first

This one rule covers every leaf (a single thing on its own):

| Leaf | Meaning |
| --- | --- |
| `{…}` | Forced text |
| `@id` | Forced icon |
| Anything else (a bare word) | **Looked up as an icon first** — if the library has it, it is an icon; if not, it is text |

```
infra:server--aws:ec2      an icon on the right
infra:server--hello         the text "hello" on the right
infra:server--{infra:api}  the text "infra:api" on the right (braces force it to be text)
```

So a **mistyped id does not fail** — it turns into text, which you can see at once.

**The icon comes first, always.** A word is looked up as an icon *before* it is read as
base-plus-badge — so `aws:ecs_1` is the icon `aws:ecs_1` if the library has one, and only
becomes `aws:ecs` with a badge when it does not. Write `aws:ecs_{1}` to be explicit.

**A badge can hold an icon**, and does not need the `@`: `a^noto:1st-place-medal` is a badge
showing that icon. `{noto:1st-place-medal}` would be the text instead.

**A group can carry a badge**: `(a[b])^1` is the composed `a[b]` with a badge.

**A style belongs to one icon**: `aws:ecs#(macaron)` is that icon in the macaron palette.
Different parts may use different styles; the ones without a style use the global one.

## The middle slot

When the content goes in the middle, how it is drawn depends on the outer icon:

- The outer icon is a **frame or a base** (the `frame:` and `base:` categories — they declare
  their own content area) → the content goes into that area
- The outer icon is anything else → the content is pressed into the middle (a small badge with
  a bubble behind it)

In one sentence: **frames take content inside, everything else takes it in the middle.**

## A few rules

- **One badge per corner** — writing the same notation twice is an error (`infra:server^1^2` ✗)
- **At most five icons stacked** — `a--b--c--d--e`
- **No spaces** — write a space inside text as `%20`
- **`?` `&` `#` `;` `/` `\` and whitespace are not allowed** — each of them means something
  else to a URL, a proxy or a cache, and letting one through is how parameters get smuggled.
  An expression is one segment of a path, not a query string
- **An expression holds at least one icon** — so it always contains a colon and never collides
  with the names of the techniques
- At most eight levels deep and three hundred characters

## Old addresses keep working

Addresses already in use keep working. But **new addresses use the expression, always**: shorter,
nothing to escape, nothing to smuggle. The grammar of the older form and the mapping onto the
expression live in the [spec](https://github.com/iconbase/sdk/blob/main/spec/compose.md) — that is
a specification, not a set of addresses to copy.

Style parameters (palette, ink, size, output pixels) still travel in the query string — the
expression has no `?` and no `&`, so nothing can be smuggled through it.

## The command line

```sh
iconbase compose 'infra:server^2'          # compose (computed locally)
iconbase get 'infra:server^2'               # the same: an expression is composed
```

## The specification

The full grammar, the semantics, the validation and the error table are in
[iconbase/sdk's spec](https://github.com/iconbase/sdk/blob/main/spec/compose.md) — both
implementations (the website and the command line) run **the same cases**, so the two cannot
drift apart.
