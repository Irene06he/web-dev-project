import validateCoordinates from './validateCoordinates.js';
import { useState } from 'react';

export default function RestroomPopup({ bathroom, distance }) {

    const [address, setAddress] = useState("");

    const handleCoordinates = async () => {
        try {
            const result = await validateCoordinates(
                40.7128,
                -74.0060
            );

            setAddress(result.address);

        } catch (error) {
            console.error("Geocoding error:", error);
        }
    }

    return (
        <div className="restroom-popup">
            <h3>{bathroom.bathroom_name}</h3>

            <button onClick={handleCoordinates}>Get Address</button>
            <h4>Address:
                {/* below doesnt work as i intend for it to :( */}
                {address}
            </h4>

            <p>
                <strong>Type:</strong> {bathroom.location_type}
            </p>

            <p>
                <strong>Operator:</strong> {bathroom.operator}
            </p>

            <p>
                <strong>Restroom Information: </strong> {bathroom.restroom_type || "Unknown"}
            </p>

            <p>
                <strong>Accessible?: </strong> {bathroom.accessibility || "Unknown"}
            </p>

            {distance !== null && (
                <p>
                    <strong>Distance:</strong>{' '}
                    {(distance / 1609.344).toFixed(2)} miles
                </p>
            )}
        </div>
    );
}