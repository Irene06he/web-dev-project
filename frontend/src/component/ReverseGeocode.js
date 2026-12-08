// https://maplibre.org/maplibre-gl-js/docs/examples/geocode-with-nominatim/
// https://nominatim.org/release-docs/latest/api/Reverse/


import { useEffect, useState } from 'react';

export default function ReverseGeocode({ latitude, longitude }) {

    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function getAddress() {

            const lat = parseFloat(latitude);
            const lon = parseFloat(longitude);

            if (
                !Number.isFinite(lat) ||
                !Number.isFinite(lon)
            ) {
                setAddress('Location unavailable');
                setLoading(false);
                return;
            }

            setLoading(true);

            try {

                const response = await fetch(
                    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2`
                );

                if (!response.ok) {
                    throw new Error('Failed to retrieve address');
                }

                const data = await response.json();

                setAddress(
                    data.display_name || 'Address unavailable'
                );

            } catch (error) {

                console.error('Reverse geocoding error:', error);
                setAddress('Unable to retrieve address');

            } finally {

                setLoading(false);

            }
        }

        getAddress();

    }, [latitude, longitude]);

    if (loading) {
        return <p>Loading address...</p>;
    }

    return (
        <p>{address}</p>
    );
}
