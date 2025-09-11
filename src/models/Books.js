import { Schema, model } from 'mongoose'
import { authorSchema } from './Author.js'

const bookSchema = new Schema({
  id: {type: Schema.Types.ObjectId},
  title: { type: String, required: true},
  publisher: { type: String},
  price: {type: Number},
  pages:{type: Number},
  author: authorSchema
}, { versionKey: false})

const book = model('livros', bookSchema)

export default book
