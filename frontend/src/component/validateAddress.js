// https://maplibre.org/maplibre-gl-js/docs/examples/geocode-with-nominatim/
// https://nominatim.org/release-docs/latest/api/Reverse/

// address to lat long

export async function validateAddress(address) {

    //geocoding to convert address into coordinates for OTP
    const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1&countrycodes=us&addressdetails=1`,
        { headers: { 'User-Agent': 'StableRoute/1.0' } }
    )

    const data = await res.json()

    if (!data.length) {
        throw new Error("Address not found")
    }

    const addressDetails = data[0].address //best match

    const nycBoroughs = new Set([
        "Manhattan",
        "New York",
        "Brooklyn",
        "Queens",
        "Bronx",
        "The Bronx",
        "Staten Island",
    ])

    const nycCounties = new Set([
        "New York County",
        "Kings County",
        "Queens County",
        "Bronx County",
        "Richmond County",
    ]);

    const borough = addressDetails.city
    const county = addressDetails.county

    //check if entered address is a borough or county
    const isNYC = nycBoroughs.has(borough) || nycCounties.has(county)

    if (!isNYC) {
        throw new Error()
    }

    //convert string to decimal
    const latitude = parseFloat(data[0].lat)
    const longitude = parseFloat(data[0].lon)
    return { latitude, longitude }
}
