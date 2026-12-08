import ReverseGeocode from '../component/ReverseGeocode.js'

export default function RestroomPopup({ bathroom, distance }) {
    return (
        <div className="restroom-popup">
            <h3>{bathroom.bathroom_name}</h3>

            <h4>Address:
                {/* below doesnt work as i intend for it to :( */}
                <ReverseGeocode
                    latitude={bathroom.latitude}
                    longitude={bathroom.longitude}
                /> </h4>

            <p>
                <strong>Type:</strong> {bathroom.location_type}
            </p>

            <p>
                <strong>Operator:</strong> {bathroom.operator}
            </p>

            <p>
                <strong>Status:</strong> {bathroom.status || "Unknown"}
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