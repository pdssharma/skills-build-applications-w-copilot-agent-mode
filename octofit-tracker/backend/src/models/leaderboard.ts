import { Schema, model, Types } from 'mongoose'

export interface ILeaderboardEntry {
  _id: Types.ObjectId
  user: Types.ObjectId
  score: number
  period?: string
}

const leaderboardSchema = new Schema<ILeaderboardEntry>({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  score: { type: Number, required: true },
  period: { type: String }
})

export default model<ILeaderboardEntry>('Leaderboard', leaderboardSchema)
