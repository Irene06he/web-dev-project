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
        return res.status(404).json({error: 'Restroom not found.'})
    }

    const restroom = await Restroom.findById(req.params.id)

    if (!restroom) {
        return res.status(404).json({error: 'Restroom not found.'})
    }
    res.json(restroom)
})

export default router
