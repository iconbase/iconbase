# The rating system

What matters most about an icon is **whether the semantics are right** — an icon drawn wrong
is worse than no icon at all. The rating exists to watch exactly that.

## Two kinds of rating

| | Who rates | How | Lands in |
| --- | --- | --- | --- |
| **AI blind review** | a model, in batches | the same sheet three times, take the median; every cell carries its own concept label so the model does not drift down a column; looked at at 96/24/16px together | archived per category in [`ratings/`](../ratings/) |
| **Human feedback** | you, no login | at the [rating desk](https://x-cmd.com/iconbase/rating): click a cell to score it, and write what is good or bad about it | stored in R2, shown next to the AI score |

**The blind-review protocol**: every cell carries its own concept label (otherwise the model
drifts), the icon goes in at its real size (16/24px is the size it actually appears at in a
diagram — blown up to 96px you cannot see the problem), and three runs are taken with the
median (single-run noise is about ±2 points).

## What the scores are for

Every icon has a **concept score** and a **craft score** (1–10 each). An average under 8, or
no score at all, means **awaiting review**.

Awaiting review does not mean "bad" — it means "nobody has looked at it yet". Those icons go
into two queues:

1. **The redesign queue** — ordered by average score, and worked the way the travel line was:
   revise the master → promote → review on the version page
2. **The human-review candidate pool** — the first batch of material for a human review
   service later on

Where it stands: all 32 self-drawn categories have real scores, roughly 230 icons are awaiting
review, and the big ones are chem 31, military 23, education 23, aviation 15.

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
