import { Schema, model, Types } from 'mongoose'

export interface IWorkout {
  _id: Types.ObjectId
  name: string
  exercises: { name: string; reps?: number; sets?: number; durationMinutes?: number }[]
  difficulty?: 'easy' | 'medium' | 'hard'
  durationMinutes?: number
}

const workoutSchema = new Schema<IWorkout>({
  name: { type: String, required: true },
  exercises: [
    {
      name: { type: String, required: true },
      reps: Number,
      sets: Number,
      durationMinutes: Number
    }
  ],
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  durationMinutes: Number
})

export default model<IWorkout>('Workout', workoutSchema)
