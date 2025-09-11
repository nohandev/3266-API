import { Schema, model } from 'mongoose'

export const authorSchema = new Schema({
  id: { type: Schema.Types.ObjectId },
  name: { type: String, required: true },
  nationality: { type: String },
}, { versionKey: false })

export const author = model('autores', authorSchema)
