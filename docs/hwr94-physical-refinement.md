# Hot Wheels physical-model refinement: the HWR94 case

The objective is the specific Mattel **HWR94** casting (Elite 64 ADVAN #83), not an approximate road-car model. The official [Mattel photos](https://creations.mattel.com/products/hot-wheels-elite64-porsche-911-gt2-evo-993-hwr94) include front, rear, side, top and several angled views. The procedure is reusable, but these geometry coefficients must not be copied to different castings or paint editions.

## 1. Register the shape before adding details

1. Confirm the physical SKU and distinguish it from same-casting releases, digital-only cars and road-car references. Establish axle/ground/wheelbase anchors in side photos; top and front/rear photos constrain width. Photographs are perspective projections, not calibrated scans.
2. Fit the structural silhouette as longitudinal body and roof stations, with real front/rear fender crowns, wheel openings, fastback and bumper transitions. Use smooth radiused cross-sections, not generic shell scaling.
3. Trace the **side daylight opening** separately from the roof silhouette. Fit the lower sill, upper opening curve, A pillar and inclined B pillar, independent rear-quarter shape and rear screen. A large glass patch on a correctly sized roof is still an inaccurate casting. On HWR94 the hand-traced photo/mesh side-window overlap increased from roughly 56% to 90%; neither number measures overall vehicle accuracy.

## 2. Build the junctions as actual geometry

- **Metal roof and pillars:** a smooth crown with a distinct rolled edge and narrow raised roof gutter, following the exact shared outer rim without leaving cracks. B-pillar cap has its own black enamel material and sits above the adjoining glazing.
- **Glass:** each pane (front, rear, door and quarter) owns its own mesh. In the two close display LODs recess it under the metal surface; HWR94 uses an approximately 0.018 m model-space depth. Inset front and rear glazing along the local curved surface normal, not along a global vertical axis. Side glass is set back across the lateral direction while retaining the calibrated side projection. This is a model-proportional setting, not a physical millimetre measurement of a 1:64 toy.
- **Seal and bright trim:** model a rounded exterior black frame, a slimmer matte rubber inner seal, and a bevelled recess between panel and glass. These are independent strips with shared boundaries and material-specific roughness, not dark painted decals. Avoid overlapping coplanar polygons, degenerate closure strips and discontinuities of the normals. Attach windshield artwork and wipers to the recessed curved glass face, not the old outer shell.
- **Other stamped or casting seams:** use material changes only where supported by physical photos, and physically fit the flange, shoulder radii, grooves and fasteners. Small details stay faithful to the actual toy; do not invent opening parts.

## 3. Validate each candidate, not just the screenshots

- Compare official side/front/rear/top pictures with actual WebGL at multiple camera positions, including close-ups of joints. Register side-window mesh outlines over the physical photo and show before/after using the same game camera. Check specular roll-off, glass transparency, material separation, shading seams, wheel stance and paint/decals together. A reference photo is not a game render.
- Prove actual material and vertex separation (glass kind, separate rubber and enamel roughness, positive physical recess under the frame). A color change or test of configuration flags is insufficient. Keep finite indices, five sensible LODs, fixed wheels/axles, and acceptable per-LOD triangle counts; retain cheaper geometry for driving LODs.
- Verify the exact physical SKU, all non-target metadata and raw vertex/index hashes across all LODs. Use target-only opt-ins; generic model packs and all other casts must remain unchanged. Do not convert a general lesson into changes to unrelated models without their own reference and validation.

## 4. Independent overhead backlight check

The 993's side DLO may already be accurate while the rear window remains too long. Register the official overhead view to the overall length/centreline, trace the backlight separately from the roof silhouette, and preserve the painted bridges above and below the pane. In HWR94 the former projected backlight extended about 0.86 m in model space; the recalibrated pane is about 0.59 m long, with tapered rounded corners, independent longitudinal half-width stations and a shallow curved crown. The approximate hand-traced overhead overlap increased from 68% to 97%, while the side-window overlay remained about 89%. Align the roof chevron and rear fender graphics with the actual new aperture, add the tiny visible roof aerial and maintain a separate deck-lid seam and curved slatted vent. Re-check the two views independently; an overhead photo is not a calibrated scan.

### V5 — front and rear die-cast detailing
Use Mattel's HWR94 physical front and rear photographs (07/08 in the official
15-view set), not generic 993 reference bodywork. The yellow headlamp is an
optical assembly: rolled painted fender housing, black rubber bezel, gold
reflector annulus, darker projector centre and radial flutes. The front bumper
has separate amber and clear corner units with a black divider and a recessed
radiator opening. At the rear, the broad dark-red lens has distinct amber
outer corners and small clear reversing inserts; a gently curved separate
bumper plate recess is cut into the face via the actual surface function.
Maintain polished hollow exhaust tips and narrow the wing upright above the
sculpted pedestal. Keep the V4 cabin/roof/backlight profile. Only close and
hero LODs use fine optical geometry; the existing five-LOD triangle ceilings
remain enforced. Test the generated actual mesh, material/colour boundaries,
the actual photo-traced surface relief, and actual stock-livery WebGL front
and rear photos before submitting. Do not confuse cosmetic highlights with
shape accuracy, or label a visual approximation as a physical scan.
V5 final pass after comparing the side/rear photos: reshape the continuous
whale-tail foot into a raised transverse rolled shelf with a narrow lower
shut line, keeping the upper wing open, and give the bonnet its own shallow
black cowl vent. This is target-only; do not broaden the changes to other 993s.

### Release gates — no performance-budget exceptions

The global fixed-body studio budget is 67,000 triangles / fewer than 45,000
vertices; close view 32,000 / 22,000, race <12,000. Reduce only the close-up
wheel tessellation and arch/deck sampling, keeping every physical glass knot,
curved seam and optical component. The photographed casting's axle-registered
display length is approximately 4.20 m, distinct from 4.37 m road-car spec.
Keep actual red stop-light material in all LODs. The original HWR92 rear bumper
crest had a nearly horizontal negative-shadow bevel at every LOD; correct the
two central bevel samples by reshaping its painted return, not by relaxing the
global shadow test. The Stagea change is an independently identifiable fix.

After the original two whole-garage gates were rerun, geometry budgets passed
for the entire catalog but the next existing rear-normal defect surfaced on
the HWG05 McLaren M6GT: the rectangular rear trim grid had reversed winding.
Correct the winding in its shared fixed/moving clamshell trim, preserving every
vertex position, authentic rear hinge and engine. Scan the exact original rear
gate for every car across four independent shards, collecting all errors rather
than stopping at the next one. With this correction all 1,215 catalog entries
were checked without further rear-normal failures. No global assertion,
threshold or performance ceiling is weakened.
