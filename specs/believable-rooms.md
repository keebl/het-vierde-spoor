# Spec: believable rooms

Status: built (draft PR; Guus's approval of the spec is pending on the decision card)
Date: 2026-12-08 (Guus: "een kamer met 20 krukjes is een beetje ongeloofwaardig … zorg dat de
kamers geloofwaardiger worden", and "ik wil ook kamers met andere vormen dan alleen vierkante")

## Goal
A big board looks like a house someone lives or works in: every room has its own mix of
things to sit, lie and stand on, nothing repeats more than a real room would, and the house
is not always a perfect square.

## Today (measured on the first 40 level-6 boards of `pool/niveau-6.json`, main 622deb3)
- A board holds about 39 pieces of 24 different drawings.
- The most repeated piece appears **6 to 20 times** per board (median 12): `kruk` 20× on the
  station, `mosmat` 20× in the forest, `bidbank` 12× in the catacombs, three identical
  Persian rugs on a manor board.
- Cause: `richIn` (`src/engine/rooms.js`) fills every room up to its minimum of props with the
  pieces that may repeat (`VAKER`), and most room kinds offer only one such piece
  (`REKWISIETEN_VAN.keuken = [kruk]`). Eleven rooms × one or two stools each = twenty stools.
- Rooms inside a board already have free shapes (they grow from seeds), but the house itself
  is always a full n×n square.

## Proposal

### A. Each piece only as often as a real room would have it
- A cap per piece per board, set in the content (`VAKER` becomes a table): stool 3, door mat 2,
  moss mat 2, prayer bench 4, bumper car 6, and so on. A room that has nothing left under its
  caps gets fewer props instead of another stool.
- Rugs: at most one rug of each size per board (each size is its own design, as Guus decided
  on 2026-11-19), plus a fifth design: a round rug of 3×3 for halls and libraries.

### B. Many more things to sit, lie and stand on, per kind of room
About twenty new pieces, drawn in the painted style of PR #70 (one bright detail each), each
with a line icon. Examples: kitchen chair and bench in the kitchen; sofa, rocking chair, pouf
and chaise longue in the hall; library steps and chesterfield in the library; sheepskin and
bunk bed in the bedroom; hall bench in the corridor; garden bench and straw bale outside;
storage chest in cellar and workshop; bar stool, yoga mat and plastic chair in the present-day
worlds. Each gets a clue word ("Pien zat op een poef", "Bram stond op het trapje").

### C. Houses that are not square
From level 4 (9×9) up, part of the boards lose one or two blocks of squares at a corner or in
the middle of a side, so the house is L-, U- or T-shaped. Nobody stands there, and the frame
and walls follow the new outline.
- "Aan de buitenmuur" and "in een hoek van het gebouw" then mean the walls of the house, not
  the edge of the square. Windows can sit in the new outer walls.
- The one-per-row-and-column rule stays; the generator still proves exactly one solution.

### D. Fixed obstacles
Pillars in big halls and crypts, and a stairwell in corridors, drawn as architecture instead
of furniture. They take the place of the unnamed blocks that big boards already have, so they
add no new clue kinds today.

### Not in this spec
Several separate buildings on one board joined by doors ("in hetzelfde gebouw als"): a later
step, as agreed in the project chat.

## Consequences
- Levels 3 to 6 and path stops from 7×7 up get new boards (one shift, `BORDVERSIE` b4).
  Levels 1–2 and path stops 5×5 and 6×6 stay exactly the same.
- A board of level 3–6 that someone left half-finished starts again empty; solved stays
  solved, path stars stay.
- `pool/` (300 boards per level 5–6) and the path are rebuilt; fingerprints rewritten.

## Checks
- New keuring rule: no piece more often on a board than its cap (`check-kamers.mjs`).
- `check:regels`, `check:redeneer`, `check:spreiding`, `check:pad`, `check:voorraad` green on
  the new boards; exactly one solution everywhere.
- Before/after measurement of the numbers above; screenshots at 390 and 1300 px.
