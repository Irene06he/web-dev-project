import express from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'

const router = express.Router()

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
    const username = String(req.body?.username ?? '').trim().toLowerCase()
    const password = String(req.body?.password ?? '')

    if (username.length < 3) {
        return res.status(400).json({error: 'Username must be at least 3 characters long.'})
    }
    if (password.length < 6) {
        return res.status(400).json({error: 'Password must be at least 6 characters long.'})
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10)
        const user = await User.create({username, passwordHash})

        req.session.userId = user.id   
        res.status(201).json({user: {username: user.username}})
    } catch (err) {
        if (err.code === 11000) {      //  "already exists"
            return res.status(409).json({error: 'That username is taken.'})
        }
        res.status(500).json({error: 'Something went wrong. Try again.'})
    }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const username = String(req.body?.username ?? '').trim().toLowerCase()
    const password = String(req.body?.password ?? '')

    const user = await User.findOne({username})
    const passwordMatches = user && await bcrypt.compare(password, user.passwordHash)

    if (!passwordMatches) {
        return res.status(401).json({error: 'Wrong username or password.'})
    }

    req.session.userId = user.id
    res.json({user: {username: user.username}})
})

// POST /api/auth/logout
router.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('connect.sid')
        res.json({ok: true})
    })
})

// GET /api/auth/me  is somebody logged in right now
router.get('/me', async (req, res) => {
    const user = req.session.userId && await User.findById(req.session.userId)

    if (!user) {
        return res.status(401).json({error: 'Not logged in.'})
    }
    res.json({user: {username: user.username}})
})

export default router
