# NFT Garage · three Porsche castings

These are procedural reconstructions of the physical NFT Garage releases. The
side views give approximate proportions. The models retain the simulator's
wheelbase, track widths, performance data, car IDs and finish order.

| Car | Casting reference | Geometry and artwork |
| --- | --- | --- |
| 921 · 911 GT3 RS | [HRX26 side view](https://www.hwcgarage.com/en/vehicle/porsche-911-gt3-rs-2023-orange-hrx26) and [packaged front view](https://hwheadline.com/content/images/2023/07/Porsche-911-GT3-RS-0-1.jpg) | A lower central bonnet blends into the round lamp sockets. The optics follow the fender surface. A swept rear shoulder, twin central outlets and solid wing pedestals complete the profile. The checkerboard tapers into a narrow stripe above the sill. |
| 930 · 935/78 | [HWW86 front, side, rear and top views](https://www.hwcgarage.com/en/vehicle/78-porsche-935-78-2024-rouge-hww86) | The door steps in between the vented fenders. The floor rises toward the long tail. The #78 panels sit inside the door and hood seams, with a curved white stripe around the rear arch. |
| 936 · 962 | [HWW91 front, side and rear views](https://www.hwcgarage.com/en/vehicle/porsche-962-2024-dore-hww91) | A low centre tray runs between the headlamp pods. The dark canopy slopes down into a wing supported by the raised outer fins. The front wheel has an extractor disc with 18 vanes, while the rear uses gold mesh spokes. The #68 graphics leave room for the small side exhaust. |

The 911 has fewer published angles. Its rear bumper, lamps and exhaust details
are estimates. All three models use the game's existing paint and reflection
system. The photographs serve as visual references only.

## Model budgets

Triangle counts from `buildRoadCar` with the stock finish. The last three
columns cover the distance meshes used on track.

| SKU | Studio (3) | Close (2) | High (1) | Medium (0) | Far (−1) |
| --- | ---: | ---: | ---: | ---: | ---: |
| HRX26 | 58,666 | 27,928 | 10,884 | 6,820 | 3,078 |
| HWW86 | 61,054 | 28,624 | 10,890 | 6,934 | 2,790 |
| HWW91 | 56,188 | 27,968 | 11,124 | 7,212 | 3,212 |

## Checking changes

Run `node --test --test-name-pattern="NFT Porsche" tests/f1-garage.test.mjs`
to check wheel placement, wheel-well clearance, front fan attachment and
framing. The full mesh tests also check bounds, material types, normals,
rotation flags and the budgets for all five detail levels.

In the garage, inspect each stock finish from the side and above. The 935/78
and 962 should fit in frame when rotating through a side view. The 911 and
935/78 carry one wordmark on the wing with a clear engine deck underneath.
The inside of the 962 endplates stays gold. Switch to the plain finish to
check the shell without the graphics.
