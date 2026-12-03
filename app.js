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
        const [lng, lat] = feature.geometry.coordinates;
        L.marker([lat,lng]) // switch up lat and lng
        .addTo(map);
    });
}

loadAreas();