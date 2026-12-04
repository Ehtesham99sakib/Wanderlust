const coordinates = window.coordinates;
console.log("Coordinates:", coordinates);
console.log("Is Array:", Array.isArray(coordinates));

const map = new mapboxgl.Map({
    accessToken: window.mapToken,
    container: 'map', // container ID
    style: 'mapbox://styles/mapbox/streets-v12', // style URL
    center: window.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9 // starting zoom
});

const marker = new mapboxgl.Marker({ color : "red" })
    .setLngLat(window.coordinates)
    .addTo(map);

    
