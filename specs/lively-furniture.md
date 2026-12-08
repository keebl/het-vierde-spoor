# Spec: lively base furniture (trial of ten) and honest zoo and Regenstad pieces

Status: approved (Guus, 2026-12-07: "akkoord"); trial approved the same evening, extension below
Date: 2026-12-06

## Goal
The player (Guus's daughter) is not drawn to the furniture drawings. Guus, 2026-12-06: "Ze
wordt er nu niet naar toe getrokken en dat is wel het doel." The trial succeeds when she
picks the new drawings over the old ones side by side, and says why.

Guus chose on 2026-12-06 (thread "Moderniseer de meubelset"):
1. **Livelier drawings of the same objects**, not modern objects. A hearth stays a hearth;
   the manor, Christmas, Halloween, the academy and Regenstad keep their era. Plus: fix the
   renamed pieces whose drawing shows something else.
2. **A trial of ten pieces first**, then the other ~76 only after her verdict.
3. She sees the trial when it is ready; that verdict decides step two.

## Today
- 86 base drawings (`MEUBELS_VAN` in `src/content/kamersoorten.js`, painted in
  `src/ui/meubelkunst-geschilderd.js`). A gallery of all of them, 2026-12-05, shows the
  real problem: almost everything is dark wood (`hout`, `houtdonker`, `houtrood`) with a
  heavy outline, also the pieces that are not old-fashioned (stove, bookcase, chest of
  drawers). It reads as brown, not as old.
- The world layers make it browner still: `WERELDSTOF` maps `hout` to `houtdonker` in
  several historical worlds.
- The 2026-11-10 restyle brightened the materials (`STOFFEN`) but did not touch the
  drawings themselves (direction 2 of `specs/visual-liveliness.md`, still open).

## Proposal
### A. Ten redrawn pieces
The ten pieces a player sees most: they come from the room kinds every historical world
uses (`zaal`, `slaapkamer`, `bibliotheek`, `keuken`).

| drawing | object | direction |
|---|---|---|
| `haard` | hearth | tiled surround in colour, bright flames, something on the mantel |
| `fauteuil` | armchair | patterned fabric, a cushion in a contrasting colour |
| `staandeklok` | grandfather clock | painted case, gold face, visible pendulum |
| `boekenkast` | bookcase | coloured book spines, a plant or a globe on a shelf |
| `ladekast` | chest of drawers | painted drawers in two colours, brass knobs |
| `bed` | bed | patchwork or striped quilt, two pillows |
| `kleerkast` | wardrobe | painted panels, a mirror strip |
| `fornuis` | stove | enamel in colour instead of black iron |
| `koelkast` | fridge | rounded 1950s fridge in a pastel colour |
| `hutkoffer` | steamer trunk | travel stickers, coloured straps |

Rules for every redrawn piece:
- **Same object, same footprint.** The silhouette may change within the drawing rules of
  `check-kamers.mjs` (bounds −1..49, bottom ≥ 36, closed paths), but the piece stays what
  its name says, so no name, no board, no solution and nothing in `pool/` changes
  (CLAUDE.md: looks change, places do not).
- **Colour from painted and lacquered surfaces, not from more wood.** New materials in
  `STOFFEN` where needed (for example a painted mint, a lacquer blue, a mustard enamel,
  a light birch), each with its own warm and cool side like the others. Light stays top
  left.
- **One focal detail per piece** (the flames, the book spines, the quilt) in a bright
  colour from the `--pop` set, so the eye has something to land on at 44 px.
- **A lighter outline only if the trial needs it.** The outline lives in `zetVorm` in
  `src/ui/geschilderd.js` and changes every drawing at once, so it stays out of the
  trial unless the ten look wrong next to the rest; then it is a separate, named step.
- **The world layer still works.** Every new material gets an entry in each `WERELDSTOF`
  table that maps wood, so a station or hospital never shows a mint wooden cupboard.
  Historical worlds may keep the colour (that is the point); where a world darkens `hout`
  on purpose (catacombs, forest), the new materials are mapped to a darker cousin there.

### B. Pieces whose drawing lies
Found 2026-12-05 by listing every renamed slot per world over its own room kinds:

| world | name | drawn as | fix |
|---|---|---|---|
| `dierentuin` | de waterpomp | `put` (a well) | existing honest drawing, e.g. `drinkfontein` |
| `dierentuin` | de sterilisator | `distilleerketel` | `autoclaaf` (already drawn for the station) |
| `dierentuin` | de voederkist | `kolenkist` (coal bunker) | an existing bin or crate drawing not yet used in that world |
| `dierentuin` | het watervat | `vat` (oak barrel) | `drum` (plastic drum), or rename to "de houten ton" |
| `noir` | de etalagepop | `vogelverschrikker` (scarecrow) | `kledingrek`, renamed, or a new mannequin drawing |
| `noir` | de stapel pallets | `houtstapel` (log pile) | rename to what it shows, or an existing honest drawing |

Each fix swaps one slot for one slot, as in `specs/modern-worlds.md` phase 1, so
`maxMeubels` per world stays the same. A swap may only use a drawing with the **same
`houding`** (blok, zit, lig, sta, rijd), because that decides where people can stand and
would change boards. Before and after, the board fingerprints in
`tools/vingerafdruk-kamers.txt` must be equal; if a rename changes them, the fix changes.

### C. The comparison for her
`vergelijk.html` ("Oud naast nieuw") already exists for exactly this. The old ten are kept
there as a frozen copy (hide, do not delete), so she sees old and new side by side at
board size (44 and 68 px), plus one landhuis board with the new pieces in place.

## Non-goals
- Modern objects in historical worlds.
- The other ~76 base drawings (step two, after her verdict).
- Portraits, board frames, light on the board (directions 3–4 of the liveliness brief).
- Clue variety ("de hints zijn te recht toe recht aan"): a separate task.
- Image files of any kind.

## Acceptance criteria
1. The ten drawings in table A are redrawn and pass `check-kamers.mjs`.
2. The six slots in table B show a drawing that matches their name; `check-kamers` green.
3. `npm run check:snel` and `npm run check:redeneer` green; the fingerprints in
   `tools/vingerafdruk-kamers.txt` unchanged (no board moved).
4. `maxMeubels` per world unchanged (measured before and after).
5. Screenshots, phone (390 px) and desktop: a landhuis board, a kerst board, a station
   board (world layer check) and a dierentuin board, light and dark. I look at each and
   say what I saw.
6. `vergelijk.html` shows old and new side by side for the ten.
7. Not live: draft pull request only; Guus decides on the merge after her verdict.

## Plan
1. Branch, spec (this file). — done
2. New materials in `STOFFEN` and their `WERELDSTOF` mappings. — 30 min
3. Redraw the ten, one at a time, looking at each at 44 and 68 px. — 3 to 4 h
4. Table B swaps, with the fingerprint check before and after. — 1 h
5. Frozen old copies on `vergelijk.html`. — 30 min
6. Checks, screenshots, pull request update. — 1 h

## Risks
- **Colour can turn into noise.** Ten bright pieces next to 76 brown ones may look patchy
  on a board. That is why the trial includes a full board, not just the gallery.
- **Engine phase C runs in another thread.** This work touches drawings and
  `kamersoorten.js` (world layers only), not the engine. If phase C also changes
  `kamersoorten.js`, the later pull request rebases.
- **Her taste is the measure.** If she does not pick the new ten, step two does not start;
  the next lever is then the outline and the board light, not more drawings.

## Extension (Guus, 2026-12-07 evening)
Guus on the trial: "Echt veel leuker maar de rest moet ook op de schop, de kleedjes en
andere items die je toont in de puzzels en de randen van de puzzels." And: "pas eerst alles
aan en dan pas live zetten". So the trial is accepted, and:

1. **The other 76 base drawings** in the same style, in batches per room kind: zaal,
   bibliotheek, gang, slaapkamer and the rest of keuken; kelder, werkplaats, laboratorium,
   sterrenwacht; buiten, serre, grafkelder, bad. Same rules as table A (same object, same
   footprint, colour from painted surfaces, one focal detail, world mapping).
2. **Rugs and props** (`REKWISIETEN_VAN`, `KLEED_VAN_MAAT`, ridden props): the four rugs, the
   doormat, the moss mat, the stool, hammock, swing, bicycle and the animals.
3. **Board frames** (`bordrand.js`, one per world): in the new style. How Draw Things is used
   is an open decision; the "no image files" rule stands until Guus decides otherwise.
   Starts with a trial of two worlds (landhuis, kerst).

   Done 2026-12-07: Guus chose to use Draw Things only for examples (redrawn in code, no
   image files). The trial (landhuis, kerst) was approved without them ("ja hartstikke
   leuk zo"), and the other 15 follow the same recipe (`lijstVan` in `bordrand.js`):
   mitred painted strips with an ink line, a repeating motif, a medallion on each side,
   a block in each corner, and a light strip under the row and column letters.

Everything stays on PR #70; nothing goes live until all three are done and `npm run
check:all` is green. The modern worlds' own drawings stay as they are.
