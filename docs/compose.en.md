# Composing icons — one expression says how

Icons can be composed, and a composed icon can be composed again. One **expression** says how
a composed icon comes out:

```
infra:server^2                        a badge on the upper right
infra:server_2                        a badge on the lower right
frame:whiteboard{你好}                text inside a frame
(frame:whiteboard)[infra:api]         an icon inside a frame
infra:server--aws:ec2                 side by side
infra:server||{生产}                  text below
```

The URL is the expression:

```
https://x-cmd.com/iconbase/draw/infra:server^2
```

Composition is computed **locally** — the command line does the same, without touching the
network.

## The notation

| Notation | Meaning |
| --- | --- |
| `cat:concept` | An icon id (one of the library's) |
| `( … )` | Grouping |
| `[ … ]` | Put inside — the right side is looked up as an icon first, and is text if there is no such icon |
| `{ … }` | Forced text |
| `@id` | Forced icon |
| `^` `^^` `_` `__` | A badge: upper right / upper left / lower right / lower left |
| `--` `\|\|` | Layout: side by side / stacked |

## The general rule: a leaf is forced text, or looked up as an icon first

| Leaf | Meaning |
| --- | --- |
| `{…}` | Forced text — whatever is inside is text, it is never looked up as an icon |
| `@id` | Forced icon |
| Anything else (a bare word) | **Looked up as an icon first** — if the library has it, it is an icon; if not, it is text |

```
a--infra:server      an icon on the right
a--hello             the text "hello" on the right
a--{infra:server}    the text "infra:server" on the right
```

So a **mistyped id does not fail** — it becomes text, which you can see at once.

## The middle slot

- The outer icon is a **frame or base** (`frame:` `base:` — it declares its own content area)
  → the content goes into that area
- The outer icon is anything else → the content is pressed into the middle (a small badge with a
  bubble behind it)

In one sentence: **frames take content inside, everything else takes it in the middle.**

## A few rules

- **One badge per corner** — writing the same notation twice is an error (`a^1^2` ✗)
- **At most 5 icons stacked** — `a--b--c--d--e`
- **No spaces** — write a space inside text as `%20`
- **`?` `&` `#` `;` `/` `\` and whitespace are not allowed** — each of them means something else
  to a URL, a proxy or a cache, and letting one through is how parameters get smuggled
- **An expression holds at least one icon** — so it always contains a colon and never collides
  with the kinds (`badge`, `in`, …)
- At most 8 levels deep and 300 characters long

## The old form still works

```
/draw/badge?icon=infra:server&rl=2
```

It stays — addresses already in use keep working. But **new addresses use the expression**:
shorter, nothing to escape, nothing to smuggle.

Style parameters (`theme=`, `scale=`, `ink=`, `px=`) still travel in the query string — the
expression has no `?` and no `&`, so nothing can be smuggled through it.

## The command line

```sh
iconbase compose 'infra:server^2'          # compose (computed locally)
iconbase get 'infra:server^2'               # the same: an expression is composed
```

Both command lines take expressions. The Rust one has no compose command yet (it is data-only),
see [mneme #20](https://github.com/iconbase/mneme/issues/20).

## The specification

The full grammar, the semantics and the conformance cases are in
[iconbase/sdk's spec](https://github.com/iconbase/sdk/blob/main/spec/compose.md) — both
implementations (TypeScript and Rust) run **the same cases**, so the two cannot drift apart.
