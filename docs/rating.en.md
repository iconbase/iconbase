# The rating system

What matters most about an icon is **whether the semantics are right** — an icon drawn wrong
is worse than no icon at all. The rating exists to watch exactly that.

## Two kinds of rating

| | Who rates | How | Lands in |
| --- | --- | --- | --- |
| **AI blind review** | model, in batches | batch scoring; the protocol is internal | [`ratings/`](../ratings/) archived per category |
| **Human feedback** | you, no login | at the [rating desk](https://x-cmd.com/iconbase/rating): click a cell to score it, and write what is good or bad about it | stored in R2, shown next to the AI score |

## What the scores are for

Every icon has a **concept score** and a **craft score** (1–10 each). An average under 8, or
no score at all, means **awaiting review**.

Awaiting review does not mean "bad" — it means "nobody has looked at it yet". Those icons go
into the redesign queue: ordered by average score, redrawn one by one, and re-scored after.

The scores themselves are not published (they live in an internal repository). What is public
is the **rule** — when an icon gets redrawn.

## How you can take part

- **Score**: open the [rating desk](https://x-cmd.com/iconbase/rating), pick a category on
  the left, click a cell for 1–5 stars, and write one line about what is good or bad — no
  login needed
- **Correct the meaning**: "this icon should mean that, not this" is worth more than a score
  — put it in the comment
- **Take one over**: if you want to change a self-drawn icon, see the
  [contribution guide](../CONTRIBUTING.en.md)

## What we do with your feedback

- Comments feed the **redesign** discussion — the low-scoring ones are decided one by one
- Semantic corrections in comments ("this drawing does not mean that") change the icon itself
- Scores go into the statistics; the "awaiting review" flag on the page is exactly that

## Privacy

A comment needs only a nickname (optional). The IP address is stored as a SHA-1 hash, and each
IP may post at most 40 comments a day. No accounts, no tracking. Details are on the
[site's own page](https://x-cmd.com/iconbase/).
