import { useEffect } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';

import mapAsset from '../asset/map.json';
import '../styles/Map.css';
import bathrooms from '../data/restrooms.json';

import * as maplibregl from 'https://unpkg.com/maplibre-gl@^6.20.0/dist/maplibre-gl.mjs';

export default function Map() {

    useEffect(() => {

        const map = new maplibregl.Map({
            container: 'map',
            style: mapAsset,
            center: [-74.0060, 40.7143], //hello financial district
            zoom: 12,
        });

        map.on('load', () => {

            // function to display bathrooms within certain radicus amt 
            function displayBathrooms(userLocation = null) {

                // have to convert it into miles. the first number is in miles, the second is what we are converting it by 
                const radius = 2 * 1609.344;

                bathrooms.forEach((facility) => {

                    const latitude = parseFloat(facility.latitude);
                    const longitude = parseFloat(facility.longitude);

                    // skip invalid coords or non functional  bathrooms
                    if (
                        !Number.isFinite(latitude) ||
                        !Number.isFinite(longitude) ||
                        facility.status !== "Operational"
                    ) {
                        return;
                    }

                    const restroomLocation = new maplibregl.LngLat(
                        longitude,
                        latitude
                    );

                    // if user allows us to view location, display br within 2m radicus. otherwise show all 
                    let distance = null;

                    if (userLocation) {
                        distance = userLocation.distanceTo(restroomLocation);

                        // ignore br outside of radicus 
                        if (distance > radius) {
                            return;
                        }
                    }

                    //  marker per br 
                    new maplibregl.Marker()
                        .setLngLat([longitude, latitude])
                        .setPopup(
                            new maplibregl.Popup().setHTML(`
                                <h3>${facility.facility_name}</h3>
                                <p>Type: ${facility.location_type}</p>
                                <p>Operator: ${facility.operator}</p>
                                <p>Status: ${facility.status}</p>
                                ${distance !== null
                                    ? `<p>Distance: ${(distance / 1609.344).toFixed(2)} miles</p>`
                                    : ''
                                }
                            `)
                        )
                        .addTo(map);

                });
            }

            // ask for user location 
            navigator.geolocation.getCurrentPosition(

                (position) => {

                    const userLatitude = position.coords.latitude;
                    const userLongitude = position.coords.longitude;

                    const userLocation = new maplibregl.LngLat(
                        userLongitude,
                        userLatitude
                    );

                    // makrer for user location 
                    new maplibregl.Marker({ color: '#551a8b' })
                        .setLngLat([userLongitude, userLatitude])
                        .setPopup(
                            new maplibregl.Popup().setText("You are here")
                        )
                        .addTo(map);

                    // map is centered on user 
                    map.flyTo({
                        center: [userLongitude, userLatitude],
                        zoom: 14.5
                    });

                    // display 
                    displayBathrooms(userLocation);

                },

                (error) => {

                    console.error("Unable to retrieve user location:", error.message);

                    // no user location, display all aka case 2 laggy 
                    displayBathrooms();

                }

            );

        });

        return () => map.remove();

    }, []);

    return <div id="map" />;

}
