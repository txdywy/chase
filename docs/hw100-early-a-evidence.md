# 100% early Legends pack — photo-evidenced draft

Base `4592d386bff345208300b83eeb77e1266b769bbb`. Six unique physical editions, reserved model IDs 2000–2005. The two 1997 16452 entries are distinct toys in the same Signature 1957 set. Source URLs (individual photos and catalog pages) and provenance/ratio method are stored in `road100-early-a-data.js`, not merely a casting family photo. No physical sample measured with calipers. Ratios inferred from oblique photos are estimates; dimensions scaled to gameplay, all performance estimated. No actual WebGL visual verification in this workspace; parent must complete front/side/rear render review and integration.

| ID | SKU, exact vehicle | Model L × W × H; WB (m) | Source photo WB/L, height/L | Distinct geometry and physical details |
|---|---|---|---|---|
| 2000 | 15586 CadZZilla purple | 5.47 × 2.05 × 1.46; 3.18 | .585,.268 estimate; rear hidden | Low long tapered fastback, fully enclosed rear skirt, body shoulders, chrome disc hubs, cream cabin |
| 2001 | 15328 CheZoom aqua | 5.14 × 2.04 × 1.20; 2.86 | .559,.245, actual side photo; 868 pixels from nose to tail, 485 between axle centres, height ~210 | low finned hardtop, distinct crown and bonnet, three broad polished spoke wheel, thin fin tails; 16609 gallery grouping not a replacement SKU |
| 2002 | 15329 Smoothster yellow | 4.17 × 2.05 × 1.64; 2.70 | .65,.395 approximate | independent rounded front/rear fender volumes, V chrome grille, khaki roof, perforated six-hole wheels, central exhaust; small rounded rear window from exact 6810 image, modeled on roof panel |
| 2003 | 15798 Vern Luce Coupe red | 3.84 × 1.76 × 1.59; 2.70 | .70,.414 estimated from low-res side | fenderless narrow front frame, visible sprung chassis, three-window cabin, dished turbine wheel, wide rear tyre. No fake moving suspension. Rear glazing not modeled; lower confidence photo |
| 2004 | 16452 1957 Ford Fairlane white | 5.57 × 2.08 × 1.48; 3.00 | .54,.266 estimate, rear hidden | open cab with red-white bench seats, curved windshield quarter glass, whitewall hubcaps, long red spear, rear deck skirt & continental spare |
| 2005 | 16452 1957 Plymouth Fury burgundy | 5.26 × 2.14 × 1.49; 3.08 | .587,.284 estimate | actual burgundy/gold trim on fins, blower, Goodyear rear markings, chrome trim; documented moving front hood with engine bay (hero only) |

Evidence limitations: CadZZilla, Fairlane and Fury exact-edition angle sources are not true orthographic; model ratios visually inferred, no claim of 3D scan precision. Smoothster rear light confirmed in individual 6810 rear image; Vern rear glazing not evidenced by the available exact low-resolution images and remains withheld. Both need visual QA. No unverified moving pieces. Vern 60mm source images are relatively low-res; reject if visual fidelity fails. Fairlane real bench upholstery must be checked instead of split bucket seat predicate.

Validated against actual base modules using Node in-memory source imports (no registry changes):
- 30 generated meshes; all five LODs each, finite data/normals/index, dimensions and geometry ceilings; clean rear surface outward winding at all levels.
- Wheelbase, glass/steering, Fury hero hood, torque curve at 50 rpm increments and engine/gear, 200-second physics simulation/sprint and CdA passed.
- Triangles hero/close/mid/low/far per ID:
  - 2000: 61002/29292/10346/6634/2536; sprint 6.5s, max 220 km/h.
  - 2001: 55350/25896/9206/5822/2528; sprint 6.5s, max 237 km/h.
  - 2002: 54960/26292/10056/6152/2628; sprint 5.8s, max 226 km/h.
  - 2003: 48754/24168/9162/5616/2402; sprint 5.196s, max 214 km/h.
  - 2004: 51514/27632/10842/6658/2488; sprint 10.5s, max 185 km/h.
  - 2005: 63259/28150/9920/6368/2482; sprint 6.6s, max 226 km/h.
- Data SHA256 `458434e4b0fca5ce5b9293001e07af68d5a7687e8c3dbcb5285a9cfa235d405b`.
- Model SHA256 `d5fac673a08f0428eabd579a8f1f939e4344640edd4b8a70b162808a4c80203c`.

Not yet integrated, deployed, or tested on phone. This isolated draft branch intentionally has no registry, UI, shared shader or runtime changes.

## CI four-angle inspection / refinement candidate

The actual initial 24-car CI contact sheet was reviewed with exact physical photos. This revealed several significant differences still requiring work, notably the Fairlane's missing red side moulding, Smoothster's floating hood ribs, Fury's insufficient tyre-size difference, flat wheel discs and oversized fins. The following bounded local changes are proposed:

- CadZZilla: remove flat wheel cap, fit a recessed polished wheel and broader grille/bumper. Body shoulder and glass framing still need visual scrutiny.
- CheZoom: replace three simplistic mag spokes with curved deep dish-hole motif, lower and slim added fin geometry, emphasize larger lamps. Body shape matches broad side reference, but front remains simplified.
- Smoothster: progressive taper of hood ribs and front V chrome grille matching front photo 6812, strips flush to surfaces; preserve small cloth rear window. Rounded fender/sculptural transitions remain less smooth than the original.
- Vern: no false rear window or new paint applied; low-res exact reference continues to limit model certainty.
- Fairlane: red strip independently raised over chrome band, widened whitewalls, body color subtle skirt detail in place of jagged dark line, thinner Continental spare, front chrome grille and bumper details. Bench seating still simplified.
- Fury: corrected relative widths/heights of front/rear tyres, lower taper of rear fins, gold grille, separate chrome bumper bars and detailed intake scope; original hero opening hood retained.

New 5LOD strict source+physics and rear geometry assertions pass across all six. Triangles hero/close/mid/low/far:
- 2000: 57930/27780/9282/5970/2544
- 2001: 56758/26668/9306/5970/2532
- 2002: 51616/26112/10044/6132/2608
- 2003: 48754/24168/9162/5616/2402
- 2004: 49466/27684/10898/6694/2524
- 2005: 62987/27862/10004/6432/2546

New source hashes:
data 51443aec3a7511a31088b77b40b23173d812341fc26057a25b4aab5e488285a0
model 2dbadac5ab5dbfcc8ffa192d85583132b64c0e8e85b804f7c94cdedf8f268ff4


The **revised** contact sheet is still pending. This is a test-passing candidate addressing observed defects, not a claim of visually verified perfection. No integration/publish by this branch.
