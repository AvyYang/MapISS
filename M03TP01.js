let map;
let marker;

function init() {
    // Création de la carte + position par défaut
    map = L.map('map').setView([51.505, -0.09], 13);

    // Création de l'icône de la station
    let stationIcon = L.icon({
            iconUrl: './icone_station.png',
            iconSize:     [40, 40],
            shadowSize:   [50, 64],
            iconAnchor:   [22, 94],
            shadowAnchor: [4, 62],
            popupAnchor:  [-3, -76]
    });

    // Création du marqueur de la station
    marker = L.marker([51.5, -0.09], {icon: stationIcon}).addTo(map);

    // Tile Layer "OpenStreetMap"
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);
    
    // Appel de la fonction recupPosition
    recupPosition();
}

function recupPosition() {
    // Fetch de l'API
    fetch('http://api.open-notify.org/iss-now.json')
        .then(donnees => donnees.json())
        .then(position => {
            // Récupération des valeurs de latitude et de longitude
            let latitude = position.iss_position.latitude;
            let longitude = position.iss_position.longitude;
            // Affichage des coordonnées sur la page
            document.getElementById('coordonees')
                .innerHTML = "Latitude = " + latitude + " | Longitude = " + longitude;
            // Modification du marqueur en fonction de la position de l'ISS
            marker.setLatLng([latitude, longitude]);
            // Modification du focus de la carte en fonction de la position de l'ISS
            map.flyTo([latitude, longitude]);
            // Rappel de la fonction toutes les secondes
            setTimeout(recupPosition, 5000);
        });
}

// Initialisation de la page après qu'elle ait chargé
onload = init;