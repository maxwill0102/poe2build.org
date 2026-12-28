# poe2-tier-consensus

A small Node.js script that combines several Path of Exile 2 tier lists into one score per build and shows how many lists stand behind it.

It is the scoring logic used on [poe2build.org](https://poe2build.org/), with a six-build sample so you can run it right away.

## Run it

Needs Node.js. There are no dependencies.

```bash
node compute.js
```

```
A    4.00  1 list   Gas Arrow Concoction Pathfinder
S    3.67  3 lists  Poisonburst Arrow Acolyte of Chayula
A    3.33  3 lists  Crossbow Tactician
A    3.33  3 lists  Boneshatter Titan
B    2.00  1 list   Freezing Trap Infiltrator
New     -  0 lists  Galvanic Rounds Deadeye
```

## How the score works

| Grade | Points |
|---|---|
| S | 4 |
| A | 3 |
| B | 2 |
| C | 1 |
| D | 0 |

A ranked top 10 counts as 4 points for places 1 to 3 and 3 points for places 4 to 10. The score is the average of the lists that rate the build. A list that doesn't mention a build is left out, not counted as zero.

| Tier | Rule |
|---|---|
| S | 3.5 or more, from at least two lists |
| A | 2.75 or more |
| B | 2.0 or more |
| C | below 2.0 |
| New | not rated yet |

The two-list rule is why the first build above has a perfect score but isn't S tier. On the site, every build shows its score next to the number of lists behind it: compare that Pathfinder on the [Ranger page](https://poe2build.org/ranger/) with the Poisonburst Arrow build on the [Acolyte of Chayula page](https://poe2build.org/acolyte-of-chayula/). Lists can also disagree: the [Tactician page](https://poe2build.org/tactician/) shows a build with an S, a B and a first place.

## Use your own data

Edit `data/sample.json`. Each source has a `type` of `letter` or `rank`, and each build lists its ratings by source key.

## Limits

- The sample was checked on 23 December 2026 for patch 1.0.1 and will go out of date.
- MetaRoad's grade is itself an average of five lists, so the sources are not fully independent.
- The script doesn't simulate or test builds. It only averages published grades.

## Sources

Grades belong to their authors: Maxroll, Output Lag and MetaRoad via Everything Edinburgh. The full table is on the [PoE2 tier list page](https://poe2build.org/tier-list/).

This is a fan project, not affiliated with Grinding Gear Games.
