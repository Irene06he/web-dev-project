import { useMemo,useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import API_URL  from '../api.js';

import 'maplibre-gl/dist/maplibre-gl.css';
import * as maplibregl from 'https://unpkg.com/maplibre-gl@^6.20.0/dist/maplibre-gl.mjs';
// https://maplibre.org/maplibre-gl-js/docs/API/

import mapAsset from '../asset/map.json';
import '../styles/Map.css';
import PopUpCard from '../component/PopUpCard.js'


export default function Map() {

    const mapRef = useRef(null);

    //for getting key
const mapStyle = useMemo(() => ({
    ...mapAsset,
    sources: {
        ...mapAsset.sources,
        openmaptiles: {
            ...mapAsset.sources.openmaptiles,
            url: `${mapAsset.sources.openmaptiles.url}?key=${process.env.REACT_APP_MAPTILER_KEY}`
        }
    }
}), []);

    useEffect(() => {
        const map = new maplibregl.Map({
            container: 'map',
            style: mapStyle,
            center: [-74.0060, 40.7143], //hello financial district
            zoom: 12,
        });

        mapRef.current = map;

        const popupRoots = [];

        map.on('load', () => {

            // function to display bathrooms within certain radicus amt 
            async function displayBathrooms(userLocation = null) {

                // have to convert it into miles. the first number is in miles, the second is what we are converting it by 
                const radius = 2 * 1609.344;
                try {
                    const response = await fetch(`${API_URL}/api/restrooms/`)
                    if (!response.ok) {
                        throw new Error('HTTP error, status:', response.status)
                    }
                    const data = await response.json()
                    console.log(data)
                    data.forEach((bathroom) => {

                        const latitude = parseFloat(bathroom.latitude);
                        const longitude = parseFloat(bathroom.longitude);

                        // skip invalid coords or non functional  bathrooms
                        if (
                            !Number.isFinite(latitude) ||
                            !Number.isFinite(longitude) ||
                            bathroom.status !== "Operational"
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

                        // container 
                        const popupContainer = document.createElement('div');

                        const popupRoot = createRoot(popupContainer);

                        popupRoots.push(popupRoot);

                        popupRoot.render(
                            <PopUpCard
                                bathroom={bathroom}
                                distance={distance}
                            />
                        );

                        //  marker per br 
                        new maplibregl.Marker()
                            .setLngLat([longitude, latitude])
                            .setPopup(
                                new maplibregl.Popup().setDOMContent(popupContainer)
                            )
                            .addTo(map);

                    });
                } catch (error) {
                    console.log("Submission failed:", error)
                }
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

        return () => {
            popupRoots.forEach((root) => root.unmount());
            map.remove();
        };

    }, [mapStyle]);

    return <div id="map" />;

}