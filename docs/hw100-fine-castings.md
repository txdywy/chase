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
| 1957 Chevrolet 150 | 2214, 2483 | `roadrlc-tri.js`, level bright line, plated fin tips |
| 1956 Chevrolet 210 | 2072, 2225, 2393, 2427, 2479, 2628 | `roadrlc-tri.js`, post in the side window, blower through a hole in the bonnet |
| 1957 Nomad | 2080, 2389, 2480, 2485, 2629 | `roadrlc-tri.js` |
| 1955 Nomad | 2300, 2301 | `roadrlc-tri.js`, open hatch in the roof |
| 1955 Bel Air | 2036, 2068, 2478 | `roadrlc-tri.js`, level stance, no pipes under the doors |

## Batch 2: Camaro, Mustang and Cougar

`road100-fine-2.js` and `road100-fine-2-data.js`. A batch may also give the casting's own finish another paint (`COATS`), and `road100-donor.js` can hang a bonnet on another edge than the donor's (`hinge`).

| Casting | Cars | Built on |
|---|---|---|
| 1969 Camaro Trans Am #6 | 2403 | `road24b.js` (Camaro SS), black top, bright lattice, eight-spoke wheels |
| 1969 Pro Street Camaro | 2394, 2412, 2623, 2626 | `road24b.js`, carburettors and scoop through a bonnet that tips forward, hoop, bar on small wheels |
| 1968 Camaro | 2023, 2281, 2282, 2302, 2303 | `road22.js`, round lamps in a black grille |
| 1967 Shelby GT500 | 2228, 2395, 2455, 2603 | `road20.js` with a level tail, two lamps in the grille, scoops in the flank and the pillar |
| 1967 Mustang | 2298, 2299 | `road20.js` with a level tail, ribs in the pillar |
| 1970 Mustang | 2024, 2404, 2459, 2460, 2600, 2624, 2627 | `road24b.js` (Boss 302) with a slim flank and arches flush with it |
| 1968 Cougar | 2264, 2265, 2318 | `road10l.js`, covered roof, two small scoops, lip on the deck |

## Batch 3: Mopar, Torino and AMX

`road100-fine-3.js` and `road100-fine-3-data.js`; the lips, posts, scoops and lamps that batches share are in `road100-trim.js`.

| Casting | Cars | Built on |
|---|---|---|
| 1971 Charger R/T | 2209, 2474 | `road03.js` |
| 1972 Charger funny car "Chi-Town Hustler" | 2467 | `road03.js` on racing wheels, injector, side pipes, blade on the tail |
| 1970 Challenger R/T | 2227, 2387 | `road14l.js` |
| 1970 Challenger T/A | 2617 | `road14l.js`, black scoop, lip, side pipes |
| 1969 GTX | 2430, 2437, 2438, 2439, 2621 | `road07.js` (Road Runner) with a flat bonnet, two scoops, foil round the wheels |
| 1970 Superbird | 2616 | `road100-fine-bird.js` |
| 1971 Torino GT | 2205, 2475 | `road08j.js` without the slats, bright scoop |
| 1963 Plymouth Max Wedge | 2062, 2082, 2428 | `road14.js` (Dodge 330) with a bonnet that opens |
| 1969 AMX | 2063, 2263, 2429 | `road14f.js` |

## Batch 4: Chevelle, 442, GSX, GTO, Nova, Monte Carlo and Firebird

`road100-fine-4.js` and `road100-fine-4-data.js`.

| Casting | Cars | Built on |
|---|---|---|
| 1969 Chevelle SS | 2064, 2233, 2613 | `road18j.js` without the vents in the bonnet |
| 1969 Oldsmobile 442 | 2021, 2061, 2083 | `road11.js`, two scoops on the bonnet, blade on the boot, two lamps a side |
| 1971 Buick GSX | 2220, 2472 | the shell of `road11.js` with its own grille, lamps in the bumper, blade |
| 1970 and 1971 Chevelle SS | 2375, 2376, 2383, 2473 | the shell of `road11.js` with a face and tail for each year |
| 1966 and 1967 GTO | 2602, 2373, 2374 | `road09g.js` |
| 1970 Nova | 2614 | `road06c.js` without the scoop |
| 1970 Monte Carlo lowrider | 2020, 2420, 2433, 2434 | `road10q.js` on wire wheels of 13 inches; the last three rise on their springs |
| 1968 Firebird convertible | 2015, 2259, 2260 | `road18f.js`, vents behind the door |
| 1970 Firebird Trans Am | 2465, 2466, 2605 | `road08f.js` with a new nose, a low lip and the shaker in the colour of the stripe |

## Batch 5: Corvettes

`road100-fine-5.js` and `road100-fine-5-data.js`.

| Casting | Cars | Built on |
|---|---|---|
| 1967 Corvette 427 | 2027, 2243, 2415, 2416, 2604 | `road04.js` (1963) with one rear pane, the wedge on the bonnet, which tips forward on the nose |
| 1967 Corvette Pro Street | 2210, 2244 | the same shell on racing wheels, injector, side pipes |
| 1958 Corvette | 2304, 2305, 2319, 2351, 2352 | `road10o.js` (1962) without its roof, with the well, seats and screen of `road05d.js` |
| 1982 Corvette | 2018, 2026, 2239 | `road22b.js` (1968) with a glass back, soft ends and a smooth bonnet |

## Batch 6: pick-ups and vans

`road100-fine-6.js` and `road100-fine-6-data.js`.

| Casting | Cars | Built on |
|---|---|---|
| 1959 El Camino | 2059, 2078, 2079, 2234, 2308, 2309, 2405, 2477 | `road25f.js` (1959 estate) cut down to a short cab under a flat roof, with an open bed and a bay of its own |
| 1970 El Camino | 2060, 2310, 2311, 2431, 2432, 2601 | `road07c.js` (1968) with its bed open |
| 1958 Apache | 2066, 2232, 2312, 2313, 2406 | `road02.js` with a round hind opening |
| 1956 Ford pick-up | 2071, 2238 | `road14j.js` without its gear: a flat cover, or an empty bed on boards |
| 1956 Ford panel | 2314, 2315 | `road03b.js` with a finned box on a lid that tips on the nose |

The mascot of 2406 and 2477 and the makers' emblems are not copied: flames and plain words stand in their place.

## Batch 7: Cadillacs

`road100-fine-7.js` and `road100-fine-7-data.js`; `road100-shift.js` makes a donor longer between its wheels.

| Casting | Cars | Built on |
|---|---|---|
| 1959 Eldorado Woodie | 2022, 2423 | `eldo59`, 0.40 m longer, with an estate house, timber frames and two surfboards |
| 1959 Cadillac hardtop | 2448, 2463, 2464, 2622 | the same shell under a thin flat roof |
| 1959 Cadillac convertible | 2449 | the same shell, open |
| 1963 Cadillac | 2450 | `deville63` |
| 1963 hearse | 2424, 2468, 2469 | `coach63` with the bright S on its flank |

## Batch 8: Volkswagens

`road100-fine-8.js` and `road100-fine-8-data.js`; `road100-shift.js` also sets a shell higher or lower over its wheels.

| Casting | Cars | Built on |
|---|---|---|
| Samba bus | 2236, 2332, 2333 | `samba`, 0.10 m lower; 2236 has blue glass |
| Panel van | 2206 | the same shell without side glass; the upper half lifts off seats, engine and frame |
| Drag bus | 2334, 2335 | the same shell, which tips on its nose, with a board on the roof |
| Pick-up | 2612 | `surfpickup`, 0.165 m lower, a flat cover over the bed and two boards on it |
| Beetle | 2207, 2336, 2337, 2618 | `kawabug` without its rack, one wide rear pane; the lid opens over the flat four |
| Baja Beetle | 2330, 2331 | `bajabug` |
| Karmann Ghia | 2606 | `ghia`; its rear lid opens over the flat four |

The flat four, the frames and the undersides are drawn from the general layout of these cars: the photographs show little of them.

## Batch 9: Fords of 1932 to 1934

`road100-fine-9.js` and `road100-fine-9-data.js`.

| Casting | Cars | Built on |
|---|---|---|
| 1932 five-window coupe | 2200, 2035, 2417, 2418, 2445 | `ford32` with four bent stacks and a plate behind the engine |
| 1932 three-window coupe | 2266, 2267 | the same shell, its quarter windows filled, with an injector of eight horns |
| 1932 sedan | 2224 | `vicky32` under a closed bonnet, one seat and a hoop inside |
| 1934 five-window coupe | 2203, 2411 | `blown34` |
| 1934 three-window coupe on wings | 2275, 2276 | `window34` |
| 1934 three-window coupe, bare | 2003, 2237, 2484 | `window34` without wings, bonnet sides or blower, 0.09 m lower |
| Dry lakes coupe | 2219, 2382 | the same shell, 0.35 m longer, its roof cut to 62 % |

## Batch 10: the 1940s and 1950

`road100-fine-10.js` and `road100-fine-10-data.js`.

| Casting | Cars | Built on |
|---|---|---|
| Timbered Buick of 1950 | 2201, 2011, 2074, 2075, 2279, 2280, 2440, 2447 | `buick50`, its posts in timber, one broad board |
| 1940 Ford coupe | 2322, 2323 | `coupe40` with its boot shut |
| 1940 Ford convertible, top up | 2273, 2274, 2442, 2443, 2426, 2452 | the same shell under a cloth top; the bonnet opens over a flathead V8 |
| 1940 Ford convertible, top down | 2215 | the same shell, open |
| 1941 Tail Dragger | 2326, 2327 | `dragger` with a bright spear |
| Midnight Otto | 2324, 2325 | `vicky32` under a closed bonnet, on open wheels |

The V8 is drawn from the general layout of the engine; the photographs show little of it.

## Barracudas, funny cars, customs (`road100-fine-11.js`)

| Castings | Catalogue numbers | Starting body |
| --- | --- | --- |
| 1970 Barracuda | 2283, 2284, 2317 | `challenger70` with one lamp a side |
| 1970 Barracuda convertible | 2377, 2378 | the same shell opened by `road100-open.js` |
| King Kuda | 2053 | `barracuda` with a ribbed bonnet and a lip |
| Snake, Snake II, Mongoose II | 2008, 2212, 2235 | `barracudafc`, the whole shell tips up |
| Top Fuel Firebird | 2226 | `firebirdfc` with a black blade between two plates |
| 1965 Impala | 2363, 2364 | `impala` without its skirts and gilt |
| 1965 Mustang convertible | 2296, 2297 | `mustang65` opened, its top folded |
| Custom Nomad | 2081, 2461, 2462 | `nomad57` with a silver panel or flames |
| 1957 Fury | 2005 | `fury58`; its bonnet opens instead of the doors |

Sponsors' marks and mascots on the racers are left out; their names stand in plain letters.

## Gassers, estates, racers, show rods (`road100-fine-12.js`)

| Castings | Catalogue numbers | Starting body |
| --- | --- | --- |
| Willys gasser of 1940 | 2250 | `willys` in one colour; its nose tips forward |
| Ford estate of 1948 | 2216, 2457, 2458 | `woody40` without its boards and blower |
| 917 K | 2052, 2231 | `k917` in the casting's liveries |
| Red Baron, Twin Mill | 2409, 2410 | `redbaron`, `twinmill` |
| Purple Passion II | 2371, 2372 | `purple` on black tyres |
| 930 Turbo | 2254, 2255 | `targa` with a closed roof |

The estate is drawn on the body of 1940: the garage has none of 1948, whose wings are fuller.

## Cars of the thirties and forties (`road100-fine-13.js`, `road100-prewar.js`)

| Castings | Catalogue numbers | What opens |
| --- | --- | --- |
| 1934 Ford, open | 2029, 2070, 2270, 2271, 2608 | nothing |
| Smoothster of 1937 | 2002, 2221, 2470 | nothing |
| Chevrolet coupe of 1937 | 2249 | the bonnet lifts off |
| Willys gassers of 1933 | 2204, 2471 | the nose tips forward |
| "0032" roadster | 2388, 2413 | the top comes off |
| Phaeton | 2328, 2329 | nothing |
| Anglia van | 2272, 2316 | the bonnet tips forward |
| Ford convertible of 1947 | 2017, 2030 | the bonnet |

The garage had no hand-drawn body for these. `road100-prewar.js` draws one from a description: curves for the body and for the wings that
stand clear of it, a hard roof, a cloth one or none, a grille, lamps, bumpers, and what moves. Wings carry a mark in their material
(metal .065) and take no artwork. The bee of 2204 and the makers' emblems are left out. For J2815 no clear photograph was found: its
cream flanks follow the catalogue's words.

## Finned cars of 1957 (`road100-fine-14.js`, `road100-tailor.js`)

| Castings | Catalogue numbers | What opens |
| --- | --- | --- |
| Oldsmobile | 2013, 2386, 2488 | the bonnet (not on 2386) |
| Cadillac Eldorado with its soft top | 2208, 2422, 2435, 2436 | the bonnet |
| Eldorado Seville | 2006, 2400, 2454 | nothing |
| Eldorado Brougham | 2361, 2362 | nothing |
| Ford Fairlane, open | 2004, 2481, 2482 | nothing |
| Ford Ranchero | 2381, 2619 | the bonnet tips forward (2619) |
| CheZoom | 2001 | nothing |
| Chevrolet funny cars | 2007, 2487 | the shell tips up from the tail |

`road100-tailor.js` gives a saloon of the fifties its own shape on the shared shell and a kit of parts: plated bumpers, crates of bars,
hooded lamps, bullets, blades of fins, bright lines round the glass. The funny cars stand on the frame of `road14g.js`. The flames of 2454
follow the catalogue's words, for no clear photograph of it was found. A car whose hind wheels run behind a skirt no longer shows the
shadow of an arch on it (`view.js` passes 1998 in place of 1999).

## Lowriders, Rivieras and open Cadillacs (`road100-fine-15.js`)

| Castings | Catalogue numbers | What moves |
| --- | --- | --- |
| Chevrolet Bel Air of 1953 | 2248, 2419, 2441, 2444, 2453 | the body rises off its axles |
| Chevrolet of 1952 | 2625 | the bonnet |
| Buick Riviera of 1969 | 2067, 2251, 2421 | the body rises off its axles (not on 2067) |
| Buick Riviera of 1964 | 2359, 2360 | nothing |
| Ford Thunderbird of 1963, two seats | 2357, 2358 | nothing |
| Ford Thunderbolt | 2369, 2370 | nothing |
| Cadillac Biarritz of 1953 | 2385, 2399, 2615 | the bonnet |
| Golden Cadillac of 1965 | 2034 | nothing |
| Ford wagon of the fifties | 2367, 2368 | nothing |
| CadZZilla | 2000 | nothing |
| Big Mutha | 2218 | the whole nose tips forward |
| Mercohaulic | 2223 | the bonnet |

The lifted frames are those of `road100-late-g.js`. The flanks of 2067, the rear lamps of 2223 and the front of 2218 were not seen in any
photograph and are drawn to match the rest of the car. 2453 was seen only in its box.

Shapes, trim and liveries follow collectors' photographs of the physical cars (the sources listed with each car). `road100-fine.js` holds the helpers for leaving out or refinishing parts of a donor.

Wheelbases were corrected where the first version had them wrong: the H1 is 3.30 m, and the Superbird 2.95 m with its long nose.

## Corvettes and sports cars (`road100-fine-16.js`, `road100-fine-17.js`)

| Castings | Catalogue numbers | What moves |
| --- | --- | --- |
| Corvette of 1953 | 2025, 2084, 2085 | the bonnet, hinged at the nose |
| Corvette SR-2 | 2349, 2350 | nothing |
| Corvette of 1984 | 2306, 2307 | nothing |
| Corvette C5, open | 2016, 2028 | the whole nose |
| Corvette C5, coupe | 2353, 2354 | nothing |
| Shelby Daytona Coupe | 2009, 2076, 2077, 2202 | the whole nose |
| Dodge Viper GTS | 2010, 2069, 2285, 2286 | the whole nose |
| Jaguar XKSS | 2055 | the whole nose |
| Jaguar XJ13 | 2056 | nothing |
| Jaguar XKR | 2058, 2256 | the bonnet, hinged at the screen |
| Porsche 550 Spyder | 2051 | the whole tail, about a pin under its lamps |
| Porsche Boxster | 2050 | nothing |
| Shelby Series 1 | 2391, 2407 | the bonnet, hinged at the nose |

`road100-sport.js` holds what they share: `clam` cuts a nose or a tail free and tips it over a bay, `motor` draws the engine under it and
keeps it below the skin, `seat` slides a lamp's outline in from the shoulder it would hang over, and `fit` keeps the roll of a shoulder above
the wheel openings. The lengths, widths and wheelbases are those the garage already had. Heights of the waist and the roof are read off
photographs. The rear of the XJ13 and of the XKSS, and the front of the Series 1 seen from below, were not in any photograph and are estimated.

## Tuned cars and three of the street (`road100-fine-18.js`)

Eight more bodies of their own, built with `road100-tailor.js`; `road100-street.js` draws what tuned cars share (planks and plates of wings,
glass-edge mirrors, a banner across the screen, a four-cylinder engine laid across the bay).

| Car | Ids | What opens |
| --- | --- | --- |
| Ford Focus ZX3 | 2241, 2245, 2396 | the bonnet |
| Ford Focus, strip car with the tall wing | 2291, 2292, 2293 | nothing |
| Honda Civic Si | 2246, 2252 (bonnet), 2342, 2343 | the bonnet of the first two |
| Toyota Celica | 2344, 2345, 2346 | nothing |
| Mercury Cougar | 2294, 2295 | nothing |
| Volkswagen New Beetle | 2321, 2338, 2339 | nothing |
| Super Tsunami | 2347, 2348 | nothing |
| Dodge Ram | 2287, 2288 | nothing |

The decals of 2241, 2294, 2295, 2342 and 2343 are drawn again for the new shells. Heights are read off photographs; the undersides, the
engine bays beyond what the castings show and the inside of the cabins are estimated.

## The last ones (`road100-fine-19.js`, `road100-fine-20.js`)

Eleven bodies for thirteen castings, all but one drawn from curves of their own with `road100-prewar.js`.

| Car | Ids | What it has now |
| --- | --- | --- |
| 1932 pick-up | 2392 | a bare V8 between the cowl and a grille shell that stands alone, a cloth top, a bed under a black cover |
| Ala Kart | 2033, 2414 | the round nose with its oval mouth and lamps on end, bobbed wings, silver curbs over the boards, rails and a gilt tail |
| 1937 Chevrolet Pro Mod | 2217 | full wings, a tall plated prow, a tail of two blades over a black deck, parachutes, a wheelie bar |
| 1941 Willys Pro Mod | 2277, 2278 | a pointed prow between full wings, chopped top, blown engine, a duck's tail that is cut away below |
| HemisFear | 2401 | bare front wheels, a nose like an arrow, one line from it over the cabin to the hips |
| Manhattan | 2402 | pontoons that fade along the doors, thin blades in the prow, skirts in white over the hind wheels; the bonnet tips back |
| Go-Mad | 2230 | the wagon of 1957 cut in two around four blown engines |
| Bizarro | 2240, 2242 | the curved screen, the silver spine over the cockpit, fins, the deep plated sill; the bonnet tips back |
| Desert truck | 2019 | a bare cage without glass, high arches, the bed's two panels with a spare between them |
| 1952 Chevrolet custom | 2610 | the shell of `tin52` (`road100-fine-15.js`) with flames of its own |

`road100-prewar.js` gained wheel openings cut into a plain flank (`cut`), windows with plated beads or without glass (`hard.bright`,
`hard.bare`), wings that carry the artwork (`wing.art`) and parts that rise with the bonnet (`cap`). The lengths of 2392, 2033, 2414 and the
height of 2019 were measured again on side views, against the wheelbase or the tyres, and differ from the first version's. The undersides,
the cabins and the engine under the bonnets of 2240, 2242 and 2402 are estimated, as is the far side of anything shown from one side only
(2277, 2278, 2401, 2402). No photograph of the racing Camaro (2611) could be reached; it keeps its first body.

## The Chevrolets of 1955 to 1957, once more

A last look through the whole series showed that its twenty-one Bel Airs, 210s, 150s and Nomads still read like saloons of the sixties. They
now stand on the shells that the club's cars of the same years got (`roadrlc-tri.js`), in the trim of each casting: `sedan` gives the longer
roof and the post behind the door, `posts` and `ribs` the smooth roof and the single leaning post of the custom Nomads. The black custom
Nomad wears its flames again: its artwork had been registered as a second layer, which nothing drew. From photographs; what they do not show
(the undersides, the cabins, the far side) is estimated.

## The old hot rods, the record cars and the show cars (`road100-fine-21.js`, `road100-fine-22.js`, `road100-fine-23.js`)

Twelve castings that still had their first bodies, all drawn anew from photographs, with artwork of their own.

| Car | Ids | What it has now |
| --- | --- | --- |
| 1932 Ford Hi-Boy | 2425, 2451, 2476, 2486, 2620 | the body without wings on bare rails, a blown V8 in the open, the grille shell of each casting, a low screen |
| Fuel altereds | 2384, 2397 | the short Topolino body behind the engine, coil springs, a frame of thin tube, the parachute's pack |
| Fuel altered with a wing | 2398 | the bucket of 1923 under a wing on black struts, a grey board round the driver, two small wheels at the back |
| Belly tank | 2213, 2497 | a drop tank with its seam, an open clear cowl, a pierced arm to the front axle, disc wheels; both castings share it |
| Mantaray | 2211 | the split nose, humps over the front wheels, eight throats in a framed bay, the bubble to the right of the middle, the wide tail |
| Outlaw | 2222 | the tub that leans forward, the white shell behind a seat of rolls, a sheet of clear plastic, the nose on its own, three pipes a side |

`road100-engine.js` holds the bare engines of these cars, `road100-bare.js` the way to draw a car of which nothing but the wheels is kept.
The bubble of 2211 stood to the left before; the photograph from behind shows it to the right.

The three Cobras (2073, 2229, 2408) were right in shape. They gained the closed oval bumper behind with its uprights, the guards at the
mouth, the plate's holder, the slots in the flank and a rounder door. The Camaros of 1968 and 1969 (`road100-fine-2.js`) got plain grilles,
square lamps in the tail, the ribbed blower with its scoop and the ribbed lamp covers of the castings that have them.
Undersides, the inside of the cabins and what no photograph shows are estimated.
