# Hot Wheels 100% · first physical edition batch

24 individually referenced editions from 1996, 1997, 1999, 2002 and 2006. This is a partial series, not a complete historical catalog. Each has exact toy SKU and edition identity (16452 and 19486 are multi-car sets), enlarged casting-derived geometry, original finish and simulated alternatives. Driving values are game estimates, not manufacturer-certified 1:1 vehicle specifications. Reference photographs are used to model geometry and are not bundled as runtime assets.

- Early: CadZZilla, CheZoom, Smoothster, Vern Luce Coupe, Fairlane Convertible, Fury Custom. See [reference notes](hw100-early-a-evidence.md).
- 1999: Boxster, 550, 917KH, King Kuda, GT350, XKSS. See [reference notes](hw100-99-a-evidence.md).
- 2002: '32 Ford, Elwoody, Daytona, Blown '34 Ford, Killer Bee, Torino. See [reference notes](hw100-mid-a-evidence.md).
- 2006 Kalifornia Kustoms: Mach 1, El Camino, GTO, GT500, Corvette, Firebird. See [reference notes](hw100-late-a-evidence.md).

Real opening pieces are enabled only when the physical casting supports them. Static, unconfirmed or hidden surfaces are not falsely advertised. Integration fixed the simulated 550 torque/power consistency (130 Nm), and the J2814 solid enamel material sentinel (-1), calibrated Boxster/550/Mach 1 simulated top speeds using their estimated drag, sculpted both open Porsche steering wheels from reference, preserving exact declared physical edition. The complete first-batch roster and measured dimensions are in [hw100-wave1.json](hw100-wave1.json).

Catalog scaling: native searchable series selector, SKU and edition identity, preserved current choice and saved paints; five folded / 24 result chips per expanded page, selected rivals pinned and at most seven activated. Geometry remains lazy-loaded; see [scale audit](hw100-catalog-scale.md). Not included: non-road trailers, motorcycles, boats, or transformable display objects; add via an appropriate gallery subsystem later.

Integration CI captures stock front/side/rear/top and verified opening angles for the first batch, plus mobile controls. Local geometry and physics tests are distinct from WebGL browser tests.

The initial real-browser gallery (96 stock views and 15 open views) revealed concrete casting differences and moving-part issues. All four packs received a source-specific correction pass; the latest geometry is subject to a second actual gallery review. Additional regression tests keep the 917 tail lamps and all five 2006 hood scoops attached to their real hinged assemblies, and constrain fixed engine air-filter clearance under the C2 bonnet. Paint recipes use the existing -1 solid enamel sentinel; stock paint references and source links are generated from the exact physical-edition registry. This batch has no runtime image downloads or new external services.
