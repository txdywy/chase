# Refined 100% castings

Castings of the 100% series are being redrawn to the standard of the Red Line Club cars. Every colour of a casting shares the new body.

| Casting | Cars | File | Built on |
|---|---|---|---|
| 1970 Superbird | 2014, 2289, 2290 | `road100-fine-bird.js` | section tables of `road07.js` |
| Hummer H1 | 2065, 2261, 2262 | `road100-fine-hummer.js` | drawn from scratch: box cab with cut windows |
| Lamborghini Miura | 2247, 2253 | `road100-fine-miura.js` | body and engine of `road25g.js`, tail only opens |
| Skyline GT-R R32 | 2320, 2340, 2341 | `road100-fine-r32.js` | body of `road26b.js` with this casting's race kit |
| Jaguar E-Type | 2057, 2257, 2258 | `road100-fine-etype.js` | body and engine of `road25b.js` |
| Ford GT40 | 2365, 2366 | `road100-fine-gt40.js` | body of `road25c.js`, no snorkels, nothing opens |
| 1963 Corvette split window | 2355, 2356 | `road100-fine-vette63.js` | body of `road04.js`, nothing opens |
| 1967 Charger | 2379, 2380 | `road100-fine-charger67.js` | body of `road05e.js`, nothing opens |
| 1965 Shelby GT350 | 2054, 2456, 2489 | `road100-fine-gt350.js` | body and engine of `road07b.js` |

## Batch 1: American cars of the fifties

From here on a batch is one mesh file and one data file (`road100-fine-1.js`, `road100-fine-1-data.js`) that `road100-registry.js` lays over the first entries (`REFINED`): a car keeps its number, finishes and sources and takes new dimensions, tyres, artwork and mesh. `road100-donor.js` puts a casting on a body that the garage already has; `roadload.js` lets a file give only the cars that are listed as its own, so an older file never brings a first mesh back.

| Casting | Cars | Built on |
|---|---|---|
| 1951 Mercury (Hirohata) | 2031, 2609 | `road06b.js` |
| 1949 Mercury | 2012, 2032, 2390, 2446, 2607 | `road06b.js` without the leaf on its flank, two windows a side, three teeth, a pipe along the sill |
| 1949 Ford Shoe Box | 2268, 2269 | `road02b.js`, engine through the bonnet |
| 1957 Chevrolet 150 | 2214, 2483 | `road11e.js`, level bright line, plated fin tips |
| 1956 Chevrolet 210 | 2072, 2225, 2393, 2427, 2479, 2628 | `road10m.js`, post in the side window, blower through a hole in the bonnet |
| 1957 Nomad | 2080, 2389, 2480, 2485, 2629 | `road07j.js` |
| 1955 Nomad | 2300, 2301 | `road09c.js`, open hatch in the roof |
| 1955 Bel Air | 2036, 2068, 2478 | `road02i.js`, level stance, no pipes under the doors |

Shapes, trim and liveries follow collectors' photographs of the physical cars (the sources listed with each car). `road100-fine.js` holds the helpers for leaving out or refinishing parts of a donor.

Wheelbases were corrected where the first version had them wrong: the H1 is 3.30 m, and the Superbird 2.95 m with its long nose.
