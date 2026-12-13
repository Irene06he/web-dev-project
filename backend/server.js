import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import authRoutes from './routes/auth.js'
import restroomRoutes from './routes/restrooms.js'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 5001

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))

if (!process.env.MONGODB_URI || !process.env.SESSION_SECRET) {
    console.log('Missing MONGODB_URI or SESSION_SECRET. Copy .env.example to .env and fill it in.')
    process.exit(1)
}

try {
    await mongoose.connect(process.env.MONGODB_URI)
} catch (err) {
    console.log('Could not connect to MongoDB:', err.message)
    process.exit(1)
}

app.use(express.json())

// Remembers who is logged in.
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: { sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 7 }   // 7 days
}))

app.use('/api/auth', authRoutes)
app.use('/api/restrooms', restroomRoutes)

app.listen(port, () => console.log(`Server running on http://localhost:${port}`))