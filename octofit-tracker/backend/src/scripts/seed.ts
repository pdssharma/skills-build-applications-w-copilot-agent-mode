/**
 * Seed the octofit_db database with test data
 *
 * Run with: `npx ts-node src/scripts/seed.ts` or `npm run seed`
 */

import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

import User from '../models/user'
import Team from '../models/team'
import Activity from '../models/activity'
import Workout from '../models/workout'
import Leaderboard from '../models/leaderboard'

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/octofit_db'

async function seed() {
  console.log('Seed the octofit_db database with test data')
  await mongoose.connect(MONGO_URI)
  console.log('Connected to', MONGO_URI)

  // Clean up
  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Activity.deleteMany({}),
    Workout.deleteMany({}),
    Leaderboard.deleteMany({})
  ])

  // Create users
  const users = await User.create([
    { name: 'Alice Morgan', email: 'alice@example.com' },
    { name: 'Bob Chen', email: 'bob@example.com' },
    { name: 'Cara Diaz', email: 'cara@example.com' }
  ])

  // Create teams
  const teamA = await Team.create({ name: 'OctoRunners', members: [users[0]._id, users[1]._id] })
  const teamB = await Team.create({ name: 'WaveRiders', members: [users[2]._id] })

  // Update users with team refs
  await User.updateMany({ _id: { $in: teamA.members } }, { $set: { team: teamA._id } })
  await User.updateMany({ _id: { $in: teamB.members } }, { $set: { team: teamB._id } })

  // Create workouts
  const workouts = await Workout.create([
    {
      name: 'Morning Run',
      exercises: [{ name: 'Run', durationMinutes: 30 }],
      difficulty: 'medium',
      durationMinutes: 30
    },
    {
      name: 'Full Body Circuit',
      exercises: [
        { name: 'Push-ups', reps: 12, sets: 3 },
        { name: 'Squats', reps: 15, sets: 3 }
      ],
      difficulty: 'hard',
      durationMinutes: 45
    }
  ])

  // Create activities
  const activities = await Activity.create([
    { user: users[0]._id, type: 'run', durationMinutes: 35, distanceKm: 6.2, calories: 320 },
    { user: users[1]._id, type: 'cycle', durationMinutes: 50, distanceKm: 20.1, calories: 620 },
    { user: users[2]._id, type: 'workout', durationMinutes: 45, calories: 450 }
  ])

  // Leaderboard entries
  await Leaderboard.create([
    { user: users[1]._id, score: 980, period: 'weekly' },
    { user: users[0]._id, score: 840, period: 'weekly' },
    { user: users[2]._id, score: 760, period: 'weekly' }
  ])

  console.log('Seeded:')
  console.log(' users:', users.length)
  console.log(' teams:', 2)
  console.log(' workouts:', workouts.length)
  console.log(' activities:', activities.length)

  await mongoose.disconnect()
  console.log('Disconnected')
}

seed().catch(err => {
  console.error('Seeding failed', err)
  process.exit(1)
})
