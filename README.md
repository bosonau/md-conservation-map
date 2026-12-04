# Maryland Conservation Lands Map

A small web mapping project built with [Leaflet](https://leafletjs.com/). It loads protected areas in Maryland from a GeoJSON file and displays them on an interactive map.

**Live demo:** https://bosonau.github.io/md-conservation-map/

## Features

- Points loaded from a GeoJSON file (`data/protected-areas.geojson`)
- Markers colored by type, with a legend and popups
- A sidebar list linked to the map: click or press Enter on an area to fly to it
- A type filter that updates the markers, list, count, and map extent together
- Switchable base maps: OpenStreetMap streets and Esri World Imagery
- Scale bar, keyboard-accessible list, and a layout that works on phones

## Run it locally

The page loads its data with `fetch`, so serve it rather than opening the file directly. In VS Code, use the Live Server extension, or run:

    npx serve .

## Notes

Locations are approximate center points for demonstration. Next steps I'd like to add: polygon boundaries for each area, and loading data from an ArcGIS feature service.
