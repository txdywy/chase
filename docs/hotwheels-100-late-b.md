# Physical Hot Wheels 100% 2006 — second late collector wave (2606–2611)

Candidate only; authored separately from accepted first-wave V5 (root integration must
add imports to road100-registry.js, not change or overwrite current data). Six unique
physical releases, all sourced from exact HCN variant photographs, 24 original images.
The adjacent `road100-late-b-refs.zip` contains the original photographic evidence,
URLs, exact variant/casting links, SHA256, dimensions and the detailed manual audit in
`manifest.json`. The physical photos are research evidence, never shipped game assets.

Source family: [2006 Kalifornia Kustoms](https://hwcollectorsnews.com/2006-kalifornia-kustoms/),
[SouthTexas physical box catalogue](https://southtexasdiecast.com/hwguide/hwbox.html).
All separate edition links are also in each vehicle's data.

| ID/SKU | Evidence and model distinctions | Opening proof |
|---|---|---|
|2606 H2984| Candy purple VW Karmann Ghia, ivory interior, silver door/belt line, twin oval nostril grilles, chrome bumpers and round headlights, five-spoke wheels. Projected WB/L ~.59, H/L~.39; game WB/L .590, H/L .345 to offset elevation in photo. | h2984-0.jpg open rear engine cover; hinge ahead of rear deck, negative lift angle. |
|2607 J0409| 1949 Mercury chopped roof, champagne/copper, cream interior, red-purple hood pinstriping, chrome-tooth grille, full rear skirts, front dish whitewall. Rear hidden; WB/L is game estimate, not measured. | none |
|2608 J2815| 1934 Ford open roadster, red/tan two-tone sides, thin teal/yellow coach line, tan open cabin, rounded exposed flowing fenders/running boards, vertical chrome radiator, round freestanding lamps, red metal hole rims. Exact photo WB/L~.62, game .617. | fixed windscreen, open cabin permanent |
|2609 J2816| 1951 Hirohata Merc rather than '49 body, red-orange, longer curved quarter glass, ivory flame/scallop side panels, hood center peak, bumper guards, whitewall front and full skirted rear. | none |
|2610 J2820| 1952 Chevrolet custom, matte black with red roof, red-orange flames on hood and side, silver five-spoke wheels, round fenders and chrome grille. WB/L projected ~.62, game .609. | j2820-2.jpg raised front hood. |
|2611 G7407| Blue/white Baldwin race Camaro, yellow Hot Wheels lettering on red flame graphic, 1 graphics, red/white/blue sill accent, rear wing, race seat cage and left red window net. Actual distinct red front/white rear perforated racing wheels; Goodyear/Eagle white sidewall lettering rotates with tyre. WB/L~.60, game .588. | none |

Images are perspective, not scans: size, stance and drivetrain are estimated for the
game. Lettering/flame vectors and model bespoke silhouettes reproduce recognizable
features; exact paint spectral measurements, sticker fonts and engine mechanical detail
are not claimed. No other hatch, pop-up lamp, door, folding roof or trunk movement is
inferred. Mercury rear wheel design is hidden in exact photos; modeled as plausible
hidden complement, not claimed confirmed. For the Camaro front/rear race rims and red
net, use the exact physical photos, not a generic street Camaro donor. Primary paint
is selectable; three other virtual paints are explicitly simulated.

Regression `tests/road100-late-b.test.mjs` uses direct pack registration as standalone.
For repo inclusion either keep standalone test and append its file to package test list,
or copy its cases into existing f1-garage.test.mjs, using already registered ROAD_CARS
filter 2606–2611, remove only addRoadCars/standalone imports and reuse existing imports.
All tests run on exact provided candidate; integrated root CI still required.
No local browser/physical device claim; use exact gallery screenshots with original
photo evidence for real stock side, top, front/rear, two openers. If a visual mismatch
remains, revise before release. 

## Render-driven corrective revision
Actual initial 960×540 Chrome shots showed floats/detached lamps, excess glass,
chrome across tire, blocky roadster fender and livery, Chevy open camera crop,
Camaro reversed tyre lettering and incorrect apron/logo. Corrections:
- Karmann: wheel-fender sample mount and embedded shell, flush oval rear lamps,
  integrated narrow louvres, wider opaque painted cap and shorter glass, low
  rounded cream seat upholstery; rear lid retained.
- '49 Mercury: much lower chopped roof with wider opaque outer cap, short
  windshield/side panes, thick painted B pillar, bright copper lower panels and
  champagne top including hood, lower interior. No rear skirt geometry changed.
- '34 Ford: reinforced molded fenders and rounded thick running boards, tan
  side panel extended to engine and door bottom, separate tapered upright real
  radiator chrome ribs, headlamp brackets, lower rounded bench; narrower fixed
  plain screen with no duplicate quarter deflectors.
- Hirohata: roof/side glazing rebalanced, lower low chrome sweep entirely clipped
  between actual wheel envelopes, curved cream scallop and reverse red flames.
  Tests now check all low chrome side triangles in the affected region, not just
  center sill.
- 1952 Chevy: dark recessed cup headlamps and shaped chrome grille frame, rounded
  hood/side flame vector bulbs, smaller glass and lower seats, widened open camera.
- Camaro: corrected the curved mapping of both mirrored top tyre labels and
  bottom labels, black outlined number placed before rear wheel arch, curved
  white outlined red/yellow stock flame logo, close-to-body white/red apron,
  rounded wing.
11 standalone regression cases pass. Actual corrective screenshots must still
be reviewed prior to publication. No root renderer/shader or registry edits are
included; isolated preview uses a separate temporary local registry.

## Final visual gate
The corrected full browser run completed `VERIFIED 6 models` using full WebGL
at 960×540, followed by final targeted `VERIFIED 2 models` after two residual
fixes. In source SHA142eeb24…, H2984 low beltline now has a physical break at both
actual tyre arches, and J2815 complete radiator is forward of the curved front,
anchored through a painted housing. Both final actual screenshots are in
`test-results/final-targeted`; supersede the initial H2984-side and J2815-front
images in the earlier corrective run. The remaining angles and unaffected cars in
`test-results/wave2-preview` are the earlier corrective pass, whose relevant model
geometry did not change in the last two edits.
12/12 standalone tests passed, including ten broader Karmann/Hirohata mid-height
chrome LOD audits, and 30 frontal rays for the full Ford radiator chrome.
Remaining bounded stylization: approximate physical paint spectrum, flames/logo
vector typography, wheels and mechanical interior; no claim of exact scans.
Known AO shader exception is handled by the root separately; screenshots from this
isolated preview may show rear skirt shading not present in the integrated renderer.

## Final existing mesh-budget compatibility refinement
An additional preflight on the repository's unchanged generic mesh gate exposed
two tight mesh budgets and dimensions metadata that no longer matched the revised
body bounds. This candidate compares the actual sculpted physical model bounding
dimensions, not OEM numbers: J0409 height 1.43 (old 1.60); J2815 length4.28,
height1.46; J2816 length5.28/width2.05/height1.44; Camaro width2.09. The
dimension and crown adjustments preserve already-approved hero render shape.
The strict test block from f1-garage.test.mjs, including its `box` helper,
was copied unchanged except the setup restricts ROAD_TEAMS to these six cars.

Final triangle budgets (detail level 3 / 2 / 1 / 0 / -1):
- H2984: 54948 / 23516 / 8268 / 5328 / 1892.
- J0409: 66756 / 28992 / 9676 / 6148 / 2036.
- J2815: 52678 / 28050 / 10858 / 6484 / 2380 (previous 13354 / 8514 / 4566
  road LODs; unchanged hero and close).
- J2816: 59938 / 29890 / 10034 / 6406 / 2118 (previous hero 68698; fan32/columns16,
  same sculpt and features, lesser smooth tessellation, all other LODs unchanged).
- J2820: 63094 / 24708 / 8416 / 5288 / 1884.
- G7407: 58154 / 26542 / 10630 / 6118 / 2286.

All five other hero mesh vertex/index bytes are identical to accepted V3.
J2816 mathematical silhouette, rocker trim and material choices are unaltered;
its hero tessellation is reduced as required. 13/13 tests pass (generic original
full strict block for all six plus 12 scoped cases), no threshold weakening.
Prior V3 browser shots apply to the unchanged hero models; J2816 revised hero
requires optional repeat screenshot due tessellation reduction. No push/deploy;
the root integrates and verifies actual full build.

## Final physics and physical-cockpit verification refinement
The whole-catalogue existing physics and engine tests pass unchanged with two
legitimate estimated calibration adjustments: Karmann uses the repository's
calculated power-balanced drag/gear (CdA .9325868, maximum 164.999 km/h at 5200
rpm, 0–100 12.00 s); Camaro 382kW at 6100rpm, peak torque650Nm no exceeded,
maximum 281.968 km/h, 0–100 4.596s. Both are simulator estimates, not OEM claims.

Karmann preserves the lower real seat geometry: close surface subdivisions
increase, and the accurate low-seat descriptor reflects the already-validated
interior. Real steering wheel/deck/panes remain present. Stock hero mesh unchanged.
J2815 actual plain windshield is verified by wheel162, seats176/50 (LOD2) and
211/85 (LOD3), deck80/168, and pane triangle counts (0,0,256,0)/(0,0,624,0).
No invented side glass.

Camaro exact front photograph g7407-1.jpg proves a left-hand racing steering
wheel and single driver race seat amid the cage. Added true steering wheel
flag3 and rounded single driver's seat with fabric #242529; no fake passenger
seat. At LOD2/3 respectively actual left seat181/256 and right seat0/0,
steer222/282, unpainted deck598/1794, red window net130/130, metal cage56/56;
all glazing triangle groups>40. This one-driver physical predicate replaces only
the ordinary two-seat test for exact G7407, not the generic checks on other cars.
Camaro hero/LOD2 count 59090/27214 triangles, Karmann LOD2 23708; all below
the same strict mesh limits.

Final 16/16: exact mesh block, both original whole-catalogue engine/physics blocks,
studio cockpit block with two narrow actual-model clauses, and 12 physical-mesh
regressions. Some hero interior geometry (Camaro's newly verified steering and
bucket) and J2816 tessellation are altered versus V3, so actual browser photos
for these latest interiors/hero should be rechecked as root sees fit; exterior
authoring, paint and verified moving parts are retained. No integration/push.
