#!/bin/zsh
cd /Users/williamcaruso/Projects/saratogablossom/assets/research/maps
while IFS="|" read yr fl fr title; do
  u="https://mil.library.ucsb.edu/ap_images/$fl/${fl}_$fr.tif"
  out="${yr}_aerial-${title}_UCSB_${fl}_${fr}"
  curl -sL -A "Mozilla/5.0 (research-bot)" -o "_work/$out.tif" "$u" && sips -s format jpeg -s formatOptions 90 "_work/$out.tif" --out "$out.jpg" >/dev/null 2>&1 && rm "_work/$out.tif"
  ls -la "$out.jpg" 2>&1 | awk '{print $5,$9}'
done <<'L'
1939|c-5750|286-76|fairchild-saratoga-village
1939|c-5750|286-75|fairchild-saratoga-nw
1939|c-5750|286-77|fairchild-saratoga-se-montalvo
1939|c-5750|286-17|fairchild-quito-saratoga-ave
1939|c-5750|286-16|fairchild-sunnyvale-saratoga-rd
1939|c-5750|286-98|fairchild-congress-springs-hills
1939|c-5750|286-18|fairchild-quito-east
1948|cdf5|2-130|cdf-saratoga-village
1948|cdf5|2-129|cdf-saratoga-south-montalvo
1948|cdf5|2-131|cdf-saratoga-north
1948|cdf5|2-102|cdf-saratoga-west-hills
1948|cdf5|4-44|cdf-quito-east
1956|civ-1956|10r-11|usda-saratoga-village
1956|civ-1956|10r-12|usda-saratoga-north
L
