# Doppio Poster — Make a Doppio poster, post it on X, win $2

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/chiidaichii1-boop/tarekujjaman-doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/chiidaichii1-boop/tarekujjaman-doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for **Doppio** — the AI note taker for meetings, classes
and calls. It transcribes and summarises in 60+ languages, even when people
switch languages mid-sentence (e.g. Bangla + English). No bot joins the
meeting, audio is never stored, and the summary with action items arrives
right after the meeting. Free: 2 hours a month, no card.

## The poster

`poster.svg` (1200×675, deterministic) carries the official Doppio logo
unaltered, the headline *"Never take meeting notes again."*, and the facts
from the brief only. `poster.png` is a headless-Chrome screenshot of the
same SVG, rendered for the X post.

## The post

The X post text is in `POST-TEXT.txt`. It carries the sponsor's required
caption verbatim plus the confirmed play code
`makefun-cable-gravel-radar`. The post URL goes in `POST.json` once the
poster is posted from a public X account.

## Entrypoint

`main.ts` (Node 22) copies `POST.json` from the repository root into
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`). That is all it does —
the house reads the post itself from X.
