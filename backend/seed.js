import 'dotenv/config'
import fs from 'fs'
import mongoose from 'mongoose'
import Restroom from './models/Restroom.js'

const restrooms = JSON.parse(fs.readFileSync(new URL('../frontend/src/data/restrooms.json', import.meta.url)))

try {
    await mongoose.connect(process.env.MONGODB_URI)
} catch (err) {
    console.log('Could not connect to MongoDB:', err.message)
    process.exit(1)
}

await Restroom.deleteMany({})         
await Restroom.insertMany(restrooms)   

console.log(`Saved ${await Restroom.countDocuments()} restrooms to MongoDB`)
await mongoose.disconnect()
