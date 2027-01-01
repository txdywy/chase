# BMW Touring profile corrections on 273d12d

Reference the [E30 HNJ60 side image](https://creations.mattel.com/products/hot-wheels-elite-64-bmw-318i-e21-hnj60) and [G81 HWR93 side images](https://creations.mattel.com/products/hot-wheels-elite64-bmw-m3-touring-hwr93). In 640 px gallery previews, E30 wheel centres are near x=166 and 515, height y=389. G81 centres are near x=135 and 499, y=378, with the nose pointing left. Register each car independently. The E30 photograph looks down across much more of the roof. Compare it using an elevated long lens and the G81 using a near-horizontal long lens. Perspective and tire contact shadows prevent exact scale recovery.

HNJ60 retains the calibrated glass and optics. The white skirt now faces out on both sides and runs to the rolled wheel lips. The rear door wraps around the leading edge of the rear tire. The eight spokes were widened and the door stamp, handles and filler revised. The moving hood has four finished edges and lands about 5 mm above the display floor. The animation uses the existing part offset channels, which are zero on the other bonnet in this base.

HWR93 has narrower independent pillars with seals, door cuts tapering toward the rear wheel, a recessed flank and a rising lower rear return. The diffuser and paired dark pipe interiors sit closer to the centreline. The optical cups, hatch badge and wraparound lamp shape were adjusted. Retain the 273d12d roof constraints. No drivetrain or handling edits.

Run `node --test tests/elite64-hnj60-physical.test.mjs tests/elite64-hwr93-physical.test.mjs` and inspect the gallery with the bonnet open and closed before release. The earlier numeric window-fit estimates refer to earlier revisions.

## G81 front view

Compare HWR93 photo 05 with an almost level long-lens view, aligning the outer edges of the blue bumper. The upper headlamp boundary is shallower, the lower openings follow the grille diagonals, and the narrow central bridge is painted body blue. Each kidney now has a separate dark back, rolled perimeter and individual horizontal blades on a common curved surface. Check both lower outside corners for body paint showing through the backing. The vent recesses are closed behind the slats.
