import express from 'express'
import mongoose from 'mongoose'
import Restroom from '../models/Restroom.js'

const router = express.Router()

// GET /api/restrooms
router.get('/', async (req, res) => {
    const restrooms = await Restroom.find()
    res.json(restrooms)
})

// GET /api/restrooms/:id  
router.get('/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(404).json({ error: 'Restroom not found.' })
    }

    const restroom = await Restroom.findById(req.params.id)

    if (!restroom) {
        return res.status(404).json({ error: 'Restroom not found.' })
    }
    res.json(restroom)
})

// POST /api/restroom/upload
router.post('/upload', async (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'No restroom data received' })
    }

    console.log('Received payload:', req.body)

    // always send a response back so the browser knows it succeeded
    return res.status(201).json({ message: 'Upload received', data: req.body })
})


export default router