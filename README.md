# The World in One Day — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/daivekn/news-image-20261203-makefun/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/daivekn/news-image-20261203-makefun/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

An original editorial front page summing up the world news of Thursday
3 December 2026 in one image, entered in the
[make.fun news image bounty](https://make.fun/bounty/news-image-20261203).

The program is `main.ts` (Node 22, standard library only). It copies the
original illustration in `entry.png` (JPEG bytes, 1024x1024, 355,848 bytes)
to `/output/entry.png`, byte-for-byte, so both runs write identical bytes.
No network is used.

The image names its day in the banner and shows six stories with short
labels: Kyiv under drones (24 dead in Ukraine), Kim in Beijing (first
state visit in 44 years), the UN report on war crimes in Lebanon,
224 dead off Mauritania after a migrant boat capsized, NASA's Europa
Clipper flying by Earth today on its way to Jupiter, and Warren Buffett
(1930-2026, dies aged 96). A ticker adds four more headlines of the day.
The illustration was generated fresh for this entry in a symbolic
editorial style with no real people's likenesses, then resized to
1024x1024 and saved as a high-quality JPEG under the 1 MiB limit.

Run it locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original illustration and text.
