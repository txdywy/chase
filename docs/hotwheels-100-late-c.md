# 2008 100% Hot Wheels 40th Anniversary series — six physical editions (2612–2617)

Independent candidate, original mesh and stock vector livery. No runtime photos,
external dependencies, main edits, registry edits or pushes. All game dimensions and
performance estimated from the uncalibrated physical photos, not OEM specifications.
The corresponding exact-source archive is 100pct-2008-late-c-reference.zip
(Library libfile_fde3_f-24c568dfa984819198c191242bec7088_2ebdaebd037481919de687e814f59685).
It carries 13 HWC/ST original matches, 6 exact blog panels, 5 clearly separated older
same-tool donors, manifest.json, blog-photos.json, file hashes and source metadata.
Photographic evidence is not shipped as game textures.

Exact family list: https://www.hwcgarage.com/en/series/100-hot-wheels-40th-anniversary-single-cars
Physical box catalogue: https://www.southtexasdiecast.com/hwguide/hwbox.html
Loose/boxed photo corroboration: https://t-hunted.blogspot.com/2021/12/hot-wheels-100-comemorativos-de-40-anos.html

|id|physical SKU / casting|source-specific sculpt and paint|opening proof|
|--|--|--|--|
|2612|M1677 VW Truck, 65mm 2005 H8592 casting|Single cab, split-window T1, low black closed cover, pearly silver-white lower shell, black and red scallop/flame graphics, two individually shaped red surfboards, chrome front wheel, rear was obscured and its appearance is not independently confirmed. Approx projected WB/L .60, model .595; estimated.|Fixed. HCN mentions chrome engine, but no exact engine cover proof.|
|2613|M1678 '69 Chevelle, 77mm 1999 casting|Orange metallic flake, white double hood and trunk stripes; fastback near-side loose HWC photo, five-spokes, tiny SS396 emblem and cream interior. Approx measured projected WB/L .58, H/L .33; model .579/.325.|HCN exact orange edition on hood-opening casting. Listed as 2007 there; confirmed 2008 boxed anniversary by HWC/ST.|
|2614|M1679 '70 Nova, 73mm 2008 casting|Gold metallic, upright squarer boxier front than Chevelle, conventional coupe roof, chrome five-spokes, thin side trim and 350/NOVA badges, black cabin. Projected WB/L .60, H/L .33; model .594/.306.|HCN exact gold one-edition 73mm casting front hood opening.|
|2615|M1680 '53 Cadillac Biarritz, 80mm 2002 reference 53692|Ice-blue metalflake convertible, white two benches, wheel skirt, separate windshield, chrome grille, chrome side spear and real fixed Continental spare cover (visible loose exact), period whitewalls. Projected WB/L .55, H/L .28; model .562/.255.|HCN exact blue edition front hood and chrome engine; open cabin itself permanent.|
|2616|M1681 '70 Plymouth Superbird, 85mm 1998 reference 19021|Purple metalflake, extended tapered nose with dark recesses, high purple wing, gray cabin, Plymouth rear-quarter lettering, chrome compact turbines, perforated side window. Projected WB/L .52, max wing H/L .31; model .520, wing1.74/5.52=.315.|Fixed, no reliable opening evidence.|
|2617|M1683 '70 Challenger Trans Am, 70mm 2002 reference 53969|Yellow with satin black hood, actual black scoop, black side stripe/T/A and 340 SIX PAK, small rear spoiler, chrome eight-spoke wheels. Projected WB/L .59, H/L .31; model .585/.301.|Exact ST and blog photograph show raised front hood; HCN exact casting page titled incorrectly as Charger but lists Pony Wars #77 and 2008 yellow edition. Correct source https://hwcollectorsnews.com/70-dodge-charger-70mm-2002/. Do not use saved 78mm R/T page for this casting.|

Source files and provenance: each CARS entry links the exact HWC physical SKU photo,
the HCN casting, ST edition list and blog. Same-color neighbouring SKU or earlier
toolings are not interchangeable. Do not treat M1684 blue VW, donor gold Chevelle/other
muscle car, 1957 donor Cadillac, Petty #43 Superbird, or 78mm Challenger R/T as equivalent
to the pictured edition. Photo angle makes all ratios approximate (±.02–.04). Colors and
engine interiors are recognizable interpretations, not spectral paint samples or scans.
No invented hinges for VW, Superbird, pop-up lamps, doors, trunks or boards.

Standalone regression `tests/road100-late-c.test.mjs` uses direct pack registration.
Run using `node --test tests/road100-late-c.test.mjs`; or add its tests to the repo's
existing test command. If integrated into f1-garage.test directly, use the existing
registered ROAD_CARS filtered to 2612–2617, and remove standalone registration/imports.
Mesh: 30 finite five-LOD builds; six x five rocker trim triangles; 90 side-projection
rear skirt visibility checks; 45 VW cover rays and 15 open Cadillac center rays;
15 Superbird wing-cap continuity rays, strict Challenger scoop crest moves with hood
and four independently verified rigid painted bonnet mounts. 11 tests passing.
Full Chromium visual approval is still pending; actual gallery compare all 6 photos
side, front, rear and top plus 4 openers before release.

## Pre-emptive second revision from preceding real browser QA
No third-wave browser shot yet; this isolated follow-up prevents regressions observed
in the preceding six models. All head/rear lamps now mount at the actual curved
front/rear panel and embed their painted shell; no generic fixed nose-plane offsets.
The T1 gets an actual central split-windscreen divider. The Cadillac now has a
correct half-width, plain separate windscreen without generated quarter deflectors,
and the silver low side spear stops outside both wheel envelopes. Chevelle, Nova,
Superbird and Challenger windows include thicker opaque roof perimeter and reduced
seat heights, preserving actual silhouette. Four hood shots use a full-body camera
similar to the just-validated late-B opener (long Cadillac 9.5m distance). 11/11
standalone tests still pass, actual third-wave visual acceptance remains pending.

## Third-wave strict preflight (V3)
All six original repository strict categories are run in separate exact test files,
with only their vehicle loops restricted to IDs 2612–2617. The lap-order and legacy
gear-ratio assertions remain untouched; no shared threshold is weakened. 
- Mesh, five LOD counts, unit normals, symmetric actual bounds, rolling flags and
  low/close/hero budgets pass.
- Source/actual bounding game estimates reconciled: M1678 Chevelle width2.02,
  M1683 Challenger width2.01, M1680 Biarritz length5.71 including the authentic
  fixed Continental rear spare, M1681 Superbird height1.74 including wing top.
  Negative cabin crown compensation retains the Superbird's roof geometry at
  1.34m rather than raising the roof to spoiler height. 
- VW power-balanced CdA 1.1342579, vmax149.999 km/h, 0–100 14.0s. Cadillac
  estimated vintage V8 torque peak2700rpm, power peak4300rpm, redline5000;
  vmax174.990 km/h, 0–100 10.9s, 151kW and torque≤405Nm. No invented OEM
  specification is asserted; all driving figures calibrated game estimates.
- Rear offset normals: the rear Continental spare mounting ring is embedded
  further inside the actual tail (rear visible round cover remains fixed) so
  the rear-facing painted sample normals point out, all five LODs.
- All twelve real one-lap simulations finish Monza/Spa using the existing
  strict generic time/ideal/top speed/gear and no-hybrid checks. 
- Biarritz genuine convertible: four smoothly contoured ivory bench zones
  front cushion/front back/rear cushion/rear back; close vertex counts
  [53,53],[47,47],[51,51],[46,46], hero [97,97],[85,85],[93,93],[82,82].
  Real underlying black floor 120/160 vertices and flagged steering wheel174/174.
  Pane groups exactly [0,0,256,0]/[0,0,624,0]; no fake side or rear windows.
  This is the only exact-source special cockpit clause. 
- Full-height outboard static side metal triangles checked across all
  30 LOD assemblies, conservative exact 2D triangle distance from both
  actual tyre circle and visible smaller arch circle where skirted; no overlap.
  Retains real body-coloured sill/side trim, excludes distinct front/rear bumpers,
  no arbitrary low-y band restriction.
- 18/18 full preflight cases pass (6 generic categories, 12 specific geometry).
  Browser visual acceptance remains required, no main/push.
