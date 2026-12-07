# Takedown requests

iconbase carries a fair number of **other people's trademarks** — brand marks, cloud vendor
marks, emoji. The copyright layer is recorded item by item (see
[`NOTICE.md`](../NOTICE.md) and [`si-manifest.json`](../si-manifest.json)); trademark rights
stay with the brands.

**If you are the trademark holder (or someone authorised to act for them) and you want one of
the marks we carry removed — please open an issue.**

## How to file it

Open an issue on [`iconbase/iconbase`](https://github.com/iconbase/iconbase/issues), title it
`[takedown] <brand>`, and say in the body:

1. **Who you are** — company or organisation, link to your site; or a note of the authority
   you are acting under
2. **Which mark** — the key (e.g. `si:example`), or the path of the icon file
3. **Your grounds** — a link to the brand guidelines or policy page; or a trademark
   registration number
4. **What you are asking for** — removal / replace with official artwork / do not use it
   outside this repository

No legal paperwork — **showing that you are the rights holder, or that it breaks your terms
of use, is enough for us to act.**

## What we do with it

| Step | What we promise |
| --- | --- |
| 1. Verify | Confirm identity and grounds. **We do not ask legal counsel** — we only read the policy page and the terms you point us at |
| 2. Remove | Take the icon and its index entry out of the data repository; drop it from the sprite; the edge cache invalidates with it |
| 3. Sync | The data repository commit → the service repository pulls and rebuilds → it is live |
| 4. Receipt | We reply in that issue with the commit that removed it |

**Target: removed within 72 hours of verification, with a note on the issue.** If your case is
more urgent (misleading or safety-related, say), say so in the issue and we will remove first
and verify afterwards, within 24 hours.

## What we do not do

- **We do not give legal advice** — we act on the terms and the grounds you supply
- **We do not pursue anyone for you** — if a third party takes material from us and does
  something else with it, that is between them and you
- **We do not notify in bulk** — one request at a time, and we answer whoever filed it

## Marks already removed

Removals are in the data repository's commit history (`git log --diff-filter=D -- icons/`).
Marks the upstream brand withdrew themselves (Simple Icons has a removal mechanism) are
withdrawn here in step with them — those are listed in
[`nonindex.json`](nonindex.json), marked "withdrawn upstream".
