#!/bin/zsh
cd /Users/williamcaruso/Projects/saratogablossom/assets/research/maps
B="https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/GeoTIFF/CA"
while IFS="|" read name id yr sc; do
  u="$B/CA_${name// /%20}_${id}_${yr}_${sc}_geo.tif"
  short=$(echo $name | tr ' ' '-' | tr 'A-Z' 'a-z')
  out="${yr}_usgs-topo-${short}-${sc}_USGS_${id}"
  curl -sL -A "Mozilla/5.0 (research-bot)" -o "_work/$out.tif" "$u" && sips -s format jpeg -s formatOptions 88 "_work/$out.tif" --out "$out.jpg" >/dev/null 2>&1 && rm "_work/$out.tif"
  ls -la "$out.jpg" 2>&1 | awk '{print $5,$9}'
done <<'L'
Palo Alto|298452|1897|62500
Palo Alto|298461|1899|62500
Palo Alto|298463|1943|62500
Palo Alto|298465|1948|62500
Cupertino|289702|1953|24000
Castle Rock Ridge|289045|1955|24000
Los Gatos|298061|1919|62500
Los Gatos|292563|1953|24000
San Jose West|300105|1953|24000
Santa Cruz|302066|1902|125000
San Jose|298900|1899|62500
L
