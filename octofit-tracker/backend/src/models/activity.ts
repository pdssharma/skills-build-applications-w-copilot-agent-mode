import { Schema, model, Types } from 'mongoose'

export interface IActivity {
  _id: Types.ObjectId
  user: Types.ObjectId
  type: string
  durationMinutes: number
  distanceKm?: number
  calories?: number
  date: Date
}

const activitySchema = new Schema<IActivity>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  distanceKm: { type: Number },
  calories: { type: Number },
  date: { type: Date, default: () => new Date() }
})

export default model<IActivity>('Activity', activitySchema)
