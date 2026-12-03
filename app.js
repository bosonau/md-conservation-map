// marker color for each type of protected area
const TYPE_COLORS = {
    "State Park": "#2f7d4f",
    "National Park": "#8a5a00",
    "Wildlife Refugee": "#1d6fa5"
};

//escape text
function escapeHtml(text) {
    const div= document.createElement("div");
    div.textContent = text ?? "";
    return div.innerHTML;
}


//create map, on MD, zoom at 8
const map = L.map("map").setView([39.0, -77.0], 8);

//add openstreetmap tiles as base map
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

//load geojson file and add markers for features
async function loadAreas() {
    const response = await fetch("data/protected-areas.geojson");
    const geojson = await response.json();

  geojson.features.forEach(feature => {
    const p = feature.properties;
    const [lng, lat] = feature.geometry.coordinates;
    const color = TYPE_COLORS[p.type] || "#555";     

    L.circleMarker([lat, lng], {
      radius: 9,
      color: "#fff",
      weight: 2,
      fillColor: color,
      fillOpacity: 0.9
    })
      .bindPopup(`<strong>${escapeHtml(p.name)}</strong><br>
                  ${escapeHtml(p.type)} &middot; ${escapeHtml(p.county)}<br>
                  ${escapeHtml(p.description)}`)
      .addTo(map);
  });

}

const legend = L.control({position:"bottomright"});
legend.onAdd = () => {
    const div = L.DomUtil.create("div", "legend");
    div.innerHTML= "<string>Type</strong><br>" + Object.entries(TYPE_COLORS)
     .map(([type,color]) => `<span class="swatch" style="background:${color}"></span>${type}`)
     .join("<br>");
    return div;
}
legend.addTo(map);

loadAreas();
