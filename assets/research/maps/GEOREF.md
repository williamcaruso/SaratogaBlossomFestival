# Lining the old maps up with the modern map

The interactive map at /orchards stretches each historic sheet between four corner coordinates (`src/content/overlays.ts`). The corners come from a least-squares affine fit (`_scripts/fit.py`) of pixel positions on the web copy (`public/archive/maps/<id>.jpg`) to real coordinates.

| Map | Reference points | Worst residual |
|---|---|---|
| 1888 Brainard, Saratoga Park | centres of sections 2, 3, 10, 11, 13, 14, 15, T8S R2W (BLM PLSS) | 31 m |
| 1890 Herrmann | centres of ten sections, T7S and T8S | 58 m |
| 1914 McMillan | five section corners, T8S R2W | 15 m |
| 1953 USGS Cupertino | neatline corner 37°15′/122°00′ and the 17′30″ and 2′30″ ticks, shifted NAD27 to WGS84 (lon −0.00106°, lat −0.00007°) | checked 12 m at Cox Ave × Saratoga-Sunnyvale Rd |

Pixel positions were picked by eye. Not yet aligned: 1876 Thompson & West, c.1885 Brainard "Vicinity of Saratoga" (rancho land, no section grid), and the 1939 and 1956 aerials (the 1939 frame is rotated roughly 30° from north; junction matching by eye was not reliable enough).

Orchard markers: `pin` in `src/content/orchards.json`, from the position of the owner's label on the 1914 or 1888 map, or an estimate from a present-day address. Section data: BLM National PLSS CadNSDI. Lot lines: County of Santa Clara, Parcels Public View (geometry only, no attributes).

## Brainard Map 12 (Quito) and Map 4 (Los Gatos), added 2026-12-27

These two sheets carry no survey sections (they lie on rancho land), so they were fitted to
present-day road junctions taken from OpenStreetMap instead of BLM section corners.
Pixel positions are in the web copies (`public/archive/maps/1886-brainard-quito.jpg`, 2107x3000;
`1885-brainard-los-gatos.jpg`, 2076x3000).

Quito, eight junctions, residuals 11 to 69 m (2.74 m per pixel):
Saratoga Ave x Prospect Rd (555,1418); Saratoga Ave x Payne Ave (905,1035);
San Tomas Aquino Rd x Payne Ave (1060,1038); Saratoga Ave x Williams Rd (1053,740);
Saratoga Ave x Stevens Creek Blvd (1305,115); Quito Rd x Pollard Rd (505,2595);
Quito Rd x McCoy Ave (507,2050); Winchester Blvd x Williams Rd (1940,725).

Los Gatos, five junctions, residuals 9 to 27 m (1.82 m per pixel):
Kennedy Rd x Los Gatos Blvd (1505,1850); Shannon Rd x Los Gatos Blvd (1660,1505);
E Main St x Los Gatos Blvd (1210,2265); Daves Ave x Winchester Blvd (1078,1045);
Los Gatos-Saratoga Rd x N Santa Cruz Ave (850,1755).

Caveat: roads have been straightened and moved since 1885, and the Los Gatos sheet is a
sketch map, so error away from the junctions may reach 150 m. Corners are in
`_scripts/corners.json` under `1886q` and `1885lg`.

## USGS survey sheets, 1895 to 1991, added 2026-12-27

Thirty-eight crops of historical topographic sheets (USGS Historical Topographic Map Collection,
GeoTIFF downloads) in `public/archive/maps/topo/`, grouped into nine eras (`_scripts/topo_eras.json`).
They are placed from the georeferencing inside each GeoTIFF, not by eye: `_scripts/geotiff_tags.py`
reads the tie point, pixel size and projection (polyconic on NAD27 for sheets to 1980, transverse
Mercator on NAD27 for 1991); `_scripts/topo_overlays.py` crops each sheet to its neatline within
lon -122.17..-121.93, lat 37.20..37.345, and converts the crop's corners to WGS84 with the local
NAD27 shift (lon -0.00106, lat -0.00007). Checked by eye against the present street map for the
1895 and 1991 sets; roads coincide.

## Aerials of 1939, 1948 and 1956, the 1876 farm map and Brainard's "vicinity" sheet, added 2026-12-27

Fitted by road junctions (aerials, Brainard) or survey section corners (1876), least-squares affine.
Thirteen frames good, two 1948 hill frames rough, one 1939 hill frame (286-98) failed and is not shown.
Maximum residuals: 1939 20 to 69 m; 1948 20 to 44 m; 1956 12 to 26 m; 1876 29 m; Brainard 44 m.
Hill parts of the frames have no control and may be 100 to 200 m off. The 1939 frames are rotated
about 35 degrees. Web copies are in `public/archive/maps/aerial/`; corners are in
`src/content/overlays-aerial.json` and `src/content/overlays.ts`.

## 1918 Sanborn sheets and address-placed markers, added 2026-12-27

Sanborn sheets 1 and 2 (Library of Congress) share one scale and orientation and abut along 3rd Street, so
they were fitted together: seven present-day street corners (Big Basin Way, formerly Lumber Street, at 3rd, 4th,
5th and 6th; Oak Street at 3rd, Saratoga-Los Gatos Road and St Charles), residuals 2 to 5 m.
The 1876 web copy was trimmed of its page margin (crop from pixel 1,1; `sips --cropOffset 0 0` crops centred).
Twenty-two registry entries were given markers from a present-day street address in the source
(US Census geocoder) or a named landmark; each marker's basis says which.

## Traced parcel outlines, added 2026-12-27

`src/content/orchard-outlines.json` holds a boundary for 88 orchards, traced by eye from the owners' maps
(1885 Los Gatos, 1886 Quito, 1888, 1890, 1914) in image pixels and converted through each map's corners.
The full results, including skipped entries, candidate polygons, traced versus lettered acreage and notes, are in
`outlines/trace-*.json`; `_scripts/merge_outlines.py` merges the traced, non-low-confidence ones.
