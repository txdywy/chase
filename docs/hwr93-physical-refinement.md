# HWR93: physical BMW M3 Touring, not a generic modern estate

Edition: Hot Wheels Elite 64 HWR93 BMW M3 Touring (2025), Frozen Portimao Blue. Source: [Mattel official physical product and photographs](https://creations.mattel.com/products/hot-wheels-elite64-bmw-m3-touring-hwr93). The official product image order is 03/04 opposite side elevations, 05 front, 06/07 overhead corners, 08 top, 10 rear. These are photos of the die-cast, not a 3D scan and not necessarily perfectly orthographic. Original 17 images were inspected.

## Registration and model changes

* Register image 04 using its two wheel centres and ground. In the 1,100 px image cropped to (40, 380)–(1060, 810), the physical wheel centres are approximately x=192,810 and the contact line y=339. A 618-pixel span corresponds to the model's 2.857 m wheelbase. Reference remains the physical die-cast. Existing game wheelbase, drivetrain, length/width/height metadata, and tuning are unchanged.
* The original generic glasshouse was a wide single sheet divided by superficial bars. It included large areas that should have been blue roof stamping. Trace the three actual glass apertures independently, take the inner window edges, not the black perimeter trim, and cut a separate front pane, rear-door pane and luggage quarter. Actual B and C pillars are metal-shaped black caps, with measured angled edges and recessed rubber profiles. The rear quarter's lower painted return stays blue, not a large black triangular patch. Two near LODs use recessed 0.015 m model-space glass and bevel profiles; the three panes remain independent in low LODs.
* The official top image shows a large gloss-black roof centre bounded by blue side rails, with subtly raised black rails. Build the central panel, narrow black seam and painted side strip on distinct actual curved mesh sections. The rear spoiler is a low curved moulding connected to the hatch header, with a small red third brake light and genuine dark shark-fin aerial (not a large suspended wing). Fit the rear hatch backlight independently and preserve the body-coloured D pillars.
* Taper the front end and give the bonnet a rounded stamped central ridge, two small front vents and continuous seams. Calibrate the two tall rounded kidney grille pockets and their centre paint bridge, several horizontal blades, shorter rounded triangular lower intakes, outer brake duct, silver front headlamp reflectors and two separate pale DRL hooks. Smooth the sculpted relief transitions after WebGL review to avoid overlapping painted fills or clipping. Actual front and rear collector plates are separate planar raised components with the small blue band and geometric lettering.
* Restore the sweeping rear shoulder, narrower sill return, crisp door shut lines, painted handles and short angled front fender blade. Restore the real close-lattice black wheel detail. Outer red rear optics wrap around the corners, with separate pale inserts in the lens, contoured hatch panel, recessed plate and real four circular exhaust ends. Original model has no opening part, so no fictitious hood/door opens.
* The Frozen Portimao finish is a vivid blue metalflake beneath satin clear, not mirror chrome. Shader changes are only HWR93 ID 4021, with real layered metallic/satin response and warm smoked glazing allowing the photographed pale interior to be visible. Colour is approximate under the game's studio rig; the simulated other finishes are retained.

## Evidence and limits

The same-camera actual game's WebGL before image made the excessive glass extent, incorrect blue roof, generic tall grille and unsupported flat rear wing clear. Intermediate after renders informed the final corrections. Projecting actual hero GLASS triangles (normal facing lateral, with crop bounds) into the axle-registered official #04 crop yields **48.8% → 95.0%** approximate mask intersection-over-union against manually traced **three side glass apertures**. This is a local hand-trace fit, not a claim of calibrated scan accuracy or whole-car shape accuracy. Tire diameter, fender curvature, optical texture and precise paint under differing lighting are still visual approximations of the photos. Final official comparison requires the combined candidate's new actual screenshot to be taken from the same in-game camera.

Original exact target mesh and rear-face normal gates both pass, existing Elite 64 wave 10 tests 6/6, standalone HWR93 regression 4/4 (three independent side panes with opaque gaps, separate black centre and real blue rails, independent silver headlamp/rear inserts and real red lamps, no fake opening flags, bounded five LODs). Final HWR93 mesh counts:

| LOD | triangles | vertices |
|---|---:|---:|
| -1 | 2,840 | 2,545 |
| 0 | 6,300 | 5,419 |
| 1 | 11,916 | 9,701 |
| 2 | 27,554 | 20,030 |
| 3 | 58,378 | 38,900 |

The fixed-car hero budget is 67,000 triangles and <45,000 vertices, close 32,000/22,000, race <12,000. Shared code is guarded by exact HWR93/HNJ60 keys plus optional geometry properties; other editions retain original paths. Combined final full old-car hash regression and desktop/320/390 real-browser acceptance should be confirmed by the release manager, followed by complete CI and live stamped resource verification before publication.
