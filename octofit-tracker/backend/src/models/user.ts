import { Schema, model, Types } from 'mongoose'

export interface IUser {
  _id: Types.ObjectId
  name: string
  email: string
  passwordHash?: string
  team?: Types.ObjectId
  createdAt?: Date
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String },
  team: { type: Schema.Types.ObjectId, ref: 'Team' },
  createdAt: { type: Date, default: () => new Date() }
})

export default model<IUser>('User', userSchema)
