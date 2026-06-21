import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
import app from './app'

const PORT = process.env.PORT || 8000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/octofit_db'
async function start() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('Connected to MongoDB')
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  } catch (err) {
    console.error('Failed to start server', err)
    process.exit(1)
  }
}

start()

// Codespaces-aware API URL support
const computedApiUrl = process.env.API_URL || (
  process.env.CODESPACE_NAME
    ? `https://${process.env.CODESPACE_NAME}-8000.githubpreview.dev`
    : `http://localhost:${PORT}`
)
process.env.API_URL = computedApiUrl
console.log(`API_URL set to ${process.env.API_URL}`)
