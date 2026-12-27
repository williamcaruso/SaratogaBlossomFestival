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
