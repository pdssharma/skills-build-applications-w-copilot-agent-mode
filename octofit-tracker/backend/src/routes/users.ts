import { Router } from 'express'
import User from '../models/user'

const router = Router()

// GET /api/users/ - list users
router.get('/', async (_req, res) => {
  const users = await User.find().select('-passwordHash').lean()
  res.json({ users })
})

// POST /api/users/ - create user
router.post('/', async (req, res) => {
  const payload = req.body
  const user = new User(payload)
  await user.save()
  const out = user.toObject()
  delete (out as any).passwordHash
  res.status(201).json({ user: out })
})

export default router
