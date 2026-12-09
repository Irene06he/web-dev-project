import mongoose from 'mongoose'

const restroomSchema = new mongoose.Schema({
    facility_name: {type: String, required: true},
    location_type: String,
    operator: String,
    status: String,
    open: String,
    hours_of_operation: String,
    changing_stations: String,
    accessibility: String,
    restroom_type: String,
    menstrual_friendly: String,
    website: {url: String},
    additional_notes: String,
    latitude: String,
    longitude: String,
    location_1: {
        type: {type: String},
        coordinates: [Number]
    }
})

export default mongoose.model('Restroom', restroomSchema)
