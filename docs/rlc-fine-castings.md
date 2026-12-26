# Refined club castings

The first cars of the Red Line Club series were drawn from a handful of shared shells, and some of them read as the wrong car. All 294 were looked at from the front and the back; those that did not hold up are being redrawn against photographs of the castings. A car keeps its key, number, measures, finishes, artwork and sources; only its mesh changes. `roadload.js` points its key at the new file; the old mesh files stay, since castings of the 100% series still build on them.

`roadmodels.js` has two more options for a shell, both off by default:

- `relief(a, y, dir)`: how far a point of the nose (`dir` -1) or the tail (`dir` 1) stands out, by its share of the half width and its height: hoods over the lamps, hollows for a mouth, pods.
- `cabin.wrap`: the glass of the windscreen runs round the corner of the cabin as far as this station, for cars of the fifties with an upright post.

## Batch 1

| Car | Number | File | What was redrawn |
|---|---|---|---|
| 1955, 1956, 1957 Bel Air; 1955, 1956, 1957 Nomad | 387, 281, 257, 290, 324, 386 | `roadrlc-1.js`, `roadrlc-tri.js` | one set of measures for the three years, each with its own nose, tail and side line; wrapped screen; the dip in the waist |
| 1962, 1963, 1965 Corvette; 1957 Thunderbird | 283, 350, 348, 242 | `roadrlc-2.js` | four lamps in a rounded nose, ducktail; pointed wings with hidden lamps; fins and round lamps |
| 1949 Ford, 1951 Mercury, So Fine 1951, 1950 Buick | 363, 339, 345, 341 | `roadrlc-3.js` | slab and fade-away wings, chopped roofs, teeth and spinners |
| 1965 Mustang, 1964 Falcon, 1963 Coupe de Ville, 1957 Buick estate | 318, 289, 385, 278 | `roadrlc-4.js` | noses with the lamps in their own eyes, notchback roofs, pods and plated blades at the tail |
| 1956 step-side, 1958 Apache, Ghia dragster | 325, 362, 322 | `roadrlc-5.js` | cabs with a wrapped screen, round hind wings, brows over the lamps; the Ghia's cone of a nose |

Measures come from published figures of the real cars; how far a hood or a hollow stands out is judged from photographs. The 1959 Eldorado (304) was compared and left as it is.
