// https://maplibre.org/maplibre-gl-js/docs/examples/geocode-with-nominatim/
// https://nominatim.org/release-docs/latest/api/Reverse/

//lat long to address
// coordinates to address

// Ensure coordinates are within NYC

export default async function validateCoordinates(latitude, longitude) {

    // Validate coordinates
    if (
        !Number.isFinite(Number(latitude)) ||
        !Number.isFinite(Number(longitude))
    ) {
        throw new Error("Invalid coordinates");
    }

    const lat = Number(latitude);
    const lon = Number(longitude);

    // Reverse geocoding request
    const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`
    );

    if (!res.ok) {
        throw new Error(`Geocoding failed: ${res.status}`);
    }

    const data = await res.json();

    console.log("Nominatim response:", data);

    if (!data || !data.address) {
        throw new Error("Address not found");
    }

    const addressDetails = data.address;

    const nycBoroughs = new Set([
        "Manhattan",
        "New York",
        "Brooklyn",
        "Queens",
        "Bronx",
        "The Bronx",
        "Staten Island",
    ]);

    const nycCounties = new Set([
        "New York County",
        "Kings County",
        "Queens County",
        "Bronx County",
        "Richmond County",
    ]);

    // Check ALL possible borough fields
    const boroughFields = [
        addressDetails.city,
        addressDetails.borough,
        addressDetails.city_district,
        addressDetails.suburb,
        addressDetails.town,
    ];

    const isNYCBorough = boroughFields.some(
        borough => nycBoroughs.has(borough)
    );

    const isNYCCounty = nycCounties.has(addressDetails.county);

    // Check NYC
    if (!isNYCBorough && !isNYCCounty) {
        console.log("Address details:", addressDetails);
        throw new Error("Coordinates are outside NYC");
    }

    // Return address and coordinates
    return {
        address: data.display_name,
        latitude: lat,
        longitude: lon
    };
}
