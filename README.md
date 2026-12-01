# Rocket Dodge — one prompt, one agent, one game

Entry for the make.fun bounty "The agent builds a game from one prompt"
(`post-x-the-agent-builds-a-game-from-20261201-0800`).

## What it is

A 30-second video about an AI coding agent building a tiny browser game
from one prompt while you watch: the prompt, the agent working, and the
finished game running, ending on make.fun's referral end card. The video is
posted natively on X; the post's address goes in `POST.json`.

## The game

`game.html` is the tiny browser game from the video: **Rocket Dodge**.
Steer the rocket with the arrow keys or WASD, dodge the falling rocks,
survive as long as you can. Score climbs with survival time, with a +5
bonus for each near miss. Open it in any browser; add `?demo=1` and the
rocket steers itself.

## The entry

- `main.ts` — the entry program. It validates the post address in
  `POST.json` and writes it to the output directory, where the gate reads
  it. Run it the way the grader does:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `POST.json` — the X post's address (`{"url": "https://x.com/<handle>/status/<id>"}`).
- `game.html` — the game the video is about.

The score is the post's views plus 10 times its likes, reposts, quotes and
replies, as make.fun reads them after the deadline.
